# Upgrading

---

## Migrating from 3.x to 4.0

---

4.0 moves to [Nitro Modules](https://github.com/mrousavy/nitro) 1.0 so the canvas links in React Native apps that build iOS with Swift Package Manager (SwiftPM), the default from React Native 0.89. Your JavaScript doesn't change; your app's build setup does.

> **CocoaPods apps stay on 3.x.** Nitro 1.0 ships no CocoaPods sources, so 4.x can't be built with CocoaPods. `RNSketchCanvas.podspec` in 4.x is a stub with no sources: a CocoaPods app that upgrades gets an empty pod and no native canvas.

See the [compatibility table](README.md#compatibility) to pick a version.

### Requirements

- React Native >= 0.88, New Architecture only. 4.x is built and tested on React Native 0.89.0; 0.88 is the minimum Nitro 1.0 accepts, but 4.x isn't tested on it.
- `react-native-nitro-modules` and `nitro-core` at exactly `1.0.0-nightly.141.gd8c0fd3b1c0d`. Nightlies change between builds, so don't use a `^` or `~` range.
- iOS: SwiftPM, Xcode 27 / Swift 6.4 (the library's `Package.swift` uses `swift-tools-version: 6.4`), iOS 16+ (up from 15.1). Raise your app target's deployment target to 16.0.
- Android: minSdk 24, as in 3.x.

### Upgrade checklist

1. **Upgrade React Native to 0.88 or newer.** The example app is on 0.89.0.
2. **Install the library and both Nitro peers:**
   ```bash
   yarn add @sourcetoad/react-native-sketch-canvas
   yarn add --exact react-native-nitro-modules@1.0.0-nightly.141.gd8c0fd3b1c0d nitro-core@1.0.0-nightly.141.gd8c0fd3b1c0d
   ```
3. **Convert iOS to SwiftPM.** In your app directory:
   ```bash
   npx react-native spm add --deintegrate
   ```
   If `pod deintegrate` crashes with a Ruby `Encoding::CompatibilityError`, run it with a UTF-8 locale:
   ```bash
   LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8 npx react-native spm add --deintegrate
   ```
   The log should show `Self-managed: RNSketchCanvas`, since the library ships its own `Package.swift`.
4. **Check every other native dependency ships a `Package.swift`.** A dependency without one fails the SwiftPM setup with `Package.swift is missing`. The example app uses `react-native-safe-area-context` 5.11.1 and `react-native-screens` 4.31.0.
5. **Adopt the UIScene life cycle (iOS 27 SDK).** Apps built with the iOS 27 SDK must use a scene delegate: add a `SceneDelegate` that creates the window and starts React Native, and a `UIApplicationSceneManifest` entry in `Info.plist` pointing at it. See [`example/ios/AppDelegate.swift`](example/ios/AppDelegate.swift) and [`example/ios/ReactNativeSketchCanvasExample/Info.plist`](example/ios/ReactNativeSketchCanvasExample/Info.plist).
6. **Remove any `sourceURL(for bridge:)` override** from your `AppDelegate`. React Native 0.89 dropped the bridge API.
7. **Android on React Native 0.89: work around a Nitro nightly build failure.** `react-native-nitro-modules` 1.0 nightly fails to compile with `'folly/folly-config.h' file not found`, because React Native 0.89's prefab no longer exports `FOLLY_NO_CONFIG`. The canvas's own native code isn't affected. Until Nitro fixes it upstream, add this to your app's `android/build.gradle` (as the example does):
   ```gradle
   // Workaround: react-native-nitro-modules 1.0 nightly misses FOLLY_NO_CONFIG with RN 0.89 prefab; remove when fixed upstream.
   subprojects { p ->
       if (p.name == "react-native-nitro-modules") {
           p.plugins.withId("com.android.library") {
               p.android.defaultConfig.externalNativeBuild.cmake.cppFlags("-DFOLLY_NO_CONFIG=1")
           }
       }
   }
   ```
8. **Update your Jest mock** (see [Jest Setup](README.md#jest-setup)). The canvas now uses the view component and hybrid class that Nitro generates, so the mock provides `getHostComponent`, `NitroViewProp` and `NitroModules.getHybridClass`, mocks `nitro-core`, and maps `#nitro/*` in `moduleNameMapper`. `callback` is no longer used. 4.x ships only ES module output, so also add `@sourcetoad/react-native-sketch-canvas` to your Jest `transformIgnorePatterns`, for example `node_modules/(?!((jest-)?react-native|@react-native(-community)?|@sourcetoad/react-native-sketch-canvas)/)`.
9. **TypeScript with `skipLibCheck: false`:** set `"resolvePackageJsonImports": true` so TypeScript finds the `#nitro/*` imports in the library's type declarations. With the default `skipLibCheck: true` from `@react-native/typescript-config` nothing changes.
10. **Metro resolving the library's `source` condition** (for example a monorepo set up like the example app): the app's Babel then compiles the library's `.nitro.ts` specs, which use decorators. Install `@babel/plugin-syntax-decorators@^7` and add `['@babel/plugin-syntax-decorators', { version: '2023-11' }]` to your Babel plugins, as [`example/babel.config.js`](example/babel.config.js) does. The default React Native Metro config resolves the built `lib/` output and needs no change.

### What doesn't change

- The public JavaScript API: `SketchCanvas` and `RNSketchCanvas` props, methods, constants and exported types are the same as in 3.x.

### Other changes

- (iOS) The privacy manifest ships in the SwiftPM resource bundle, `RNSketchCanvas_RNSketchCanvas.bundle/PrivacyInfo.xcprivacy`.

## Migrating from 2.x

---

3.0 replaces the Fabric component and TurboModule with a Nitro view, and merges every export into one `save()` and one `onSketchSaved`.

- Install the peer dependency `react-native-nitro-modules` (~0.37.1). React Native >= 0.86 and the New Architecture are required.
- `SketchCanvas.save()` takes a [SaveOptions](README.md#saveoptions-object) object whose `type` picks the output: `'file'` (the default), `'base64'` or `'arraybuffer'`. It returns `Promise<SaveResult>` (`{ success, type, data }`).
- `RNSketchCanvas.save()` takes no arguments. It reads `savePreference()`, whose `type` picks the output (see [SavePreference](README.md#savepreference-object)), and also returns `Promise<SaveResult>`.
- **Breaking:** `getBase64()` and `onGenerateBase64` are removed. Use `save({ type: 'base64' })`; the result arrives in `onSketchSaved` and in the promise.
- **Breaking:** the second argument of `onSketchSaved` is now a [SaveResponse](README.md#saveresult-and-saveresponse-objects) object (`{ type, data }`) instead of the saved path. For a file save, the path is `response.data` (`null` on failure).
- The positional `save(imageType, transparent, folder, filename, includeImage, includeText, cropToImageSize)` still works and saves a file, but it is deprecated and will be removed in a future major version.
- If the canvas isn't ready (not mounted yet, unmounted, or Android's native canvas isn't ready), the promise rejects with `Error('Canvas is not ready')` and `onSketchSaved` doesn't fire (as in 2.x).
- `OnChangeEventType` is deprecated. It's still exported, but no change events use it anymore.
- Update your Jest mock (see [Jest Setup](README.md#jest-setup)).

In 2.x you passed positional arguments, the path arrived as the second `onSketchSaved` argument, and base64 had its own method and callback:

```tsx
<SketchCanvas
  ref={canvas}
  onSketchSaved={(success, path) => console.log(success, path)}
  onGenerateBase64={({ base64 }) => console.log(base64)}
/>;
canvas.current.save('png', false, 'RNSketchCanvas', 'drawing', true, true, false);
canvas.current.getBase64('png', false, true, true, false);
```

In 3.0 you pass an options object (omitted options use their defaults), and every result arrives in `onSketchSaved`:

```tsx
<SketchCanvas
  ref={canvas}
  onSketchSaved={(success, response) => {
    if (response.type === 'file') {
      console.log(success, response.data);
    } else if (response.type === 'base64') {
      console.log(response.data);
    }
  }}
/>;
canvas.current.save({ folder: 'RNSketchCanvas', filename: 'drawing' });
canvas.current.save({ type: 'base64' });
```

Or await the result of a specific call:

```tsx
const { success, data: path } = await canvas.current.save({ folder: 'RNSketchCanvas', filename: 'drawing' });
const { data: base64 } = await canvas.current.save({ type: 'base64' });
```

Behaviour changes (iOS, from the Swift rewrite):

- All `text` field changes are applied. 2.x could skip some updates to an existing `text` array.
- A save that fails to create its folder no longer crashes. It resolves `{ success: false, type: 'file', data: null }`.

Other changes:

- `initialPaths` now loads once even when the canvas becomes ready before its first layout.
- Android text without `fontSize` uses size 0 instead of throwing.
- A stroke or path with a missing or invalid colour is sent as colour 0 (`#00000000`), which both platforms draw as an eraser stroke, as 2.x did on iOS.
- Android keeps the drawing, background image and text when the canvas is detached and re-attached (for example pushing a screen and popping back), as iOS does. 2.x blanked the canvas and dropped every later command. The canvas releases its memory when it unmounts.

`onInitialPathsLoaded` is unchanged at runtime: it still receives `{ loadedCount }`.
