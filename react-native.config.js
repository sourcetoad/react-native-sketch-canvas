/**
 * Autolinking config for this repo's example app (not published).
 *
 * The library has no codegen components. Without `componentDescriptors` the CLI globs the whole
 * library root, which follows the example's SwiftPM autolinking symlink
 * (example/ios/build/generated/autolinking/libs/RNSketchCanvas) back into itself and fails
 * with ENAMETOOLONG.
 */
module.exports = {
  dependency: {
    platforms: {
      android: {
        componentDescriptors: [],
      },
    },
  },
};
