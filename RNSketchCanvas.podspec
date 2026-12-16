require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

# @sourcetoad/react-native-sketch-canvas 4.x builds through Swift Package Manager (Package.swift).
# The React Native CLI still needs a podspec to discover iOS dependencies; CocoaPods apps must use @sourcetoad/react-native-sketch-canvas 3.x.
Pod::Spec.new do |s|
  s.name         = "RNSketchCanvas"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]
  s.source       = { :git => "https://github.com/sourcetoad/react-native-sketch-canvas", :tag => "#{s.version}" }
  s.ios.deployment_target = "16.0"
end
