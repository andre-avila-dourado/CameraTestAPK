# CAMERA TEST APK

CODE BOOTSTRAP AJAX is a JavaScript file and Bootstrap to implement and creating Data to  download after insert.
The `CAMERA TEST APK` is a treinament code JavaScript.
I create a Javascript file with especifics validations from Data Inserts, contains a especific game the variables.
The validate form not so must working, but the a variables troble is work for me.


# INSTRUCTIONS GENERALS THIS SCRIPT

  - This code not apresent necessary implementations, this is somany work treinament.
  - A file Data Json is import in loading this page.
  - The download your work pode ser feito ao final do trabalho.
  - Ou seja, this form pode ser usado para anotations in (memory) at your reloading page.
  - E no final pode ser feito um donwload as informations.
  - The file `filereload.json` pode ser alterado conforme sua necessidade.

**Note:** this code is a treinament from JavaScript and BoostStrap and not use this code to fraude or outras travessuras que serão de sua responsabilidade exclusiva. Não me responsabiliso por nada que venha a acontecer de forma alguma sobre a implementação deste código em qualquer que seja a sua aplicação.

**License** [ production build ] [ https://airsistemasweb.com.br ]

## Example Usage in you html

```ts
console.log("use in your projects")
```

# GENERALS STRUCTURE THIS SCRIPT

```
.
├── cameraTest.apk
├── config.xml
├── ionic.config.json
├── package.json
├── package-lock.json
├── platforms
│   ├── android
│   │   ├── android.json
│   │   ├── app
│   │   │   ├── build.gradle
│   │   │   └── src
│   │   │       └── main
│   │   │           ├── AndroidManifest.xml
│   │   │           ├── assets
│   │   │           │   └── www
│   │   │           │       ├── assets
│   │   │           │       │   ├── fonts
│   │   │           │       │   │   ├── ionicons.eot
│   │   │           │       │   │   ├── ionicons.scss
│   │   │           │       │   │   ├── ionicons.svg
│   │   │           │       │   │   ├── ionicons.ttf
│   │   │           │       │   │   ├── ionicons.woff
│   │   │           │       │   │   ├── ionicons.woff2
│   │   │           │       │   │   ├── noto-sans-bold.ttf
│   │   │           │       │   │   ├── noto-sans-bold.woff
│   │   │           │       │   │   ├── noto-sans-regular.ttf
│   │   │           │       │   │   ├── noto-sans-regular.woff
│   │   │           │       │   │   ├── noto-sans.scss
│   │   │           │       │   │   ├── roboto-bold.ttf
│   │   │           │       │   │   ├── roboto-bold.woff
│   │   │           │       │   │   ├── roboto-bold.woff2
│   │   │           │       │   │   ├── roboto-light.ttf
│   │   │           │       │   │   ├── roboto-light.woff
│   │   │           │       │   │   ├── roboto-light.woff2
│   │   │           │       │   │   ├── roboto-medium.ttf
│   │   │           │       │   │   ├── roboto-medium.woff
│   │   │           │       │   │   ├── roboto-medium.woff2
│   │   │           │       │   │   ├── roboto-regular.ttf
│   │   │           │       │   │   ├── roboto-regular.woff
│   │   │           │       │   │   ├── roboto-regular.woff2
│   │   │           │       │   │   └── roboto.scss
│   │   │           │       │   ├── icon
│   │   │           │       │   │   └── favicon.ico
│   │   │           │       │   └── imgs
│   │   │           │       │       └── logo.png
│   │   │           │       ├── build
│   │   │           │       │   ├── main.css
│   │   │           │       │   ├── main.css.map
│   │   │           │       │   ├── main.js
│   │   │           │       │   ├── main.js.map
│   │   │           │       │   ├── polyfills.js
│   │   │           │       │   ├── sw-toolbox.js
│   │   │           │       │   ├── vendor.js
│   │   │           │       │   └── vendor.js.map
│   │   │           │       ├── cordova.js
│   │   │           │       ├── cordova-js-src
│   │   │           │       │   ├── android
│   │   │           │       │   │   ├── nativeapiprovider.js
│   │   │           │       │   │   └── promptbasednativeapi.js
│   │   │           │       │   ├── exec.js
│   │   │           │       │   ├── platform.js
│   │   │           │       │   └── plugin
│   │   │           │       │       └── android
│   │   │           │       │           └── app.js
│   │   │           │       ├── cordova_plugins.js
│   │   │           │       ├── index.html
│   │   │           │       ├── manifest.json
│   │   │           │       ├── plugins
│   │   │           │       │   ├── cordova-plugin-camera
│   │   │           │       │   │   └── www
│   │   │           │       │   │       ├── CameraConstants.js
│   │   │           │       │   │       ├── Camera.js
│   │   │           │       │   │       ├── CameraPopoverHandle.js
│   │   │           │       │   │       └── CameraPopoverOptions.js
│   │   │           │       │   ├── cordova-plugin-device
│   │   │           │       │   │   └── www
│   │   │           │       │   │       └── device.js
│   │   │           │       │   ├── cordova-plugin-ionic-keyboard
│   │   │           │       │   │   └── www
│   │   │           │       │   │       └── android
│   │   │           │       │   │           └── keyboard.js
│   │   │           │       │   └── cordova-plugin-splashscreen
│   │   │           │       │       └── www
│   │   │           │       │           └── splashscreen.js
│   │   │           │       └── service-worker.js
│   │   │           ├── java
│   │   │           │   ├── com
│   │   │           │   │   └── airsistemasweb
│   │   │           │   │       └── cameraTest
│   │   │           │   │           └── MainActivity.java
│   │   │           │   ├── io
│   │   │           │   │   └── ionic
│   │   │           │   │       └── keyboard
│   │   │           │   │           └── IonicKeyboard.java
│   │   │           │   └── org
│   │   │           │       └── apache
│   │   │           │           └── cordova
│   │   │           │               ├── camera
│   │   │           │               │   ├── CameraLauncher.java
│   │   │           │               │   ├── CordovaUri.java
│   │   │           │               │   ├── ExifHelper.java
│   │   │           │               │   └── FileHelper.java
│   │   │           │               ├── device
│   │   │           │               │   └── Device.java
│   │   │           │               ├── splashscreen
│   │   │           │               │   └── SplashScreen.java
│   │   │           │               └── whitelist
│   │   │           │                   └── WhitelistPlugin.java
│   │   │           ├── libs
│   │   │           └── res
│   │   │               ├── drawable-land-hdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-land-ldpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-land-mdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-land-xhdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-land-xxhdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-land-xxxhdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-port-hdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-port-ldpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-port-mdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-port-xhdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-port-xxhdpi
│   │   │               │   └── screen.png
│   │   │               ├── drawable-port-xxxhdpi
│   │   │               │   └── screen.png
│   │   │               ├── mipmap-hdpi
│   │   │               │   └── icon.png
│   │   │               ├── mipmap-ldpi
│   │   │               │   └── icon.png
│   │   │               ├── mipmap-mdpi
│   │   │               │   └── icon.png
│   │   │               ├── mipmap-xhdpi
│   │   │               │   └── icon.png
│   │   │               ├── mipmap-xxhdpi
│   │   │               │   └── icon.png
│   │   │               ├── mipmap-xxxhdpi
│   │   │               │   └── icon.png
│   │   │               ├── values
│   │   │               │   └── strings.xml
│   │   │               └── xml
│   │   │                   ├── config.xml
│   │   │                   └── provider_paths.xml
│   │   ├── build.gradle
│   │   ├── cordova
│   │   │   ├── android_sdk_version
│   │   │   ├── android_sdk_version.bat
│   │   │   ├── Api.js
│   │   │   ├── build
│   │   │   ├── build.bat
│   │   │   ├── check_reqs
│   │   │   ├── check_reqs.bat
│   │   │   ├── clean
│   │   │   ├── clean.bat
│   │   │   ├── defaults.xml
│   │   │   ├── lib
│   │   │   │   ├── Adb.js
│   │   │   │   ├── AndroidManifest.js
│   │   │   │   ├── AndroidProject.js
│   │   │   │   ├── android_sdk.js
│   │   │   │   ├── AndroidStudio.js
│   │   │   │   ├── builders
│   │   │   │   │   ├── builders.js
│   │   │   │   │   ├── GenericBuilder.js
│   │   │   │   │   ├── GradleBuilder.js
│   │   │   │   │   └── StudioBuilder.js
│   │   │   │   ├── build.js
│   │   │   │   ├── check_reqs.js
│   │   │   │   ├── device.js
│   │   │   │   ├── emulator.js
│   │   │   │   ├── getASPath.bat
│   │   │   │   ├── install-device
│   │   │   │   ├── install-device.bat
│   │   │   │   ├── install-emulator
│   │   │   │   ├── install-emulator.bat
│   │   │   │   ├── list-devices
│   │   │   │   ├── list-devices.bat
│   │   │   │   ├── list-emulator-images
│   │   │   │   ├── list-emulator-images.bat
│   │   │   │   ├── list-started-emulators
│   │   │   │   ├── list-started-emulators.bat
│   │   │   │   ├── log.js
│   │   │   │   ├── plugin-build.gradle
│   │   │   │   ├── pluginHandlers.js
│   │   │   │   ├── prepare.js
│   │   │   │   ├── retry.js
│   │   │   │   ├── run.js
│   │   │   │   ├── start-emulator
│   │   │   │   └── start-emulator.bat
│   │   │   ├── log
│   │   │   ├── log.bat
│   │   │   ├── loggingHelper.js
│   │   │   ├── node_modules
│   │   │   │   ├── abbrev
│   │   │   │   │   ├── abbrev.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── android-versions
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── tests
│   │   │   │   │       └── index.test.js
│   │   │   │   ├── ansi
│   │   │   │   │   ├── examples
│   │   │   │   │   │   ├── beep
│   │   │   │   │   │   │   └── index.js
│   │   │   │   │   │   ├── clear
│   │   │   │   │   │   │   └── index.js
│   │   │   │   │   │   ├── cursorPosition.js
│   │   │   │   │   │   └── progress
│   │   │   │   │   │       └── index.js
│   │   │   │   │   ├── History.md
│   │   │   │   │   ├── lib
│   │   │   │   │   │   ├── ansi.js
│   │   │   │   │   │   └── newlines.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── balanced-match
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── LICENSE.md
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── base64-js
│   │   │   │   │   ├── base64js.min.js
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── test
│   │   │   │   │       ├── big-data.js
│   │   │   │   │       ├── convert.js
│   │   │   │   │       └── url-safe.js
│   │   │   │   ├── big-integer
│   │   │   │   │   ├── BigInteger.d.ts
│   │   │   │   │   ├── BigInteger.js
│   │   │   │   │   ├── BigInteger.min.js
│   │   │   │   │   ├── bower.json
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── tsconfig.json
│   │   │   │   ├── bplist-parser
│   │   │   │   │   ├── bplistParser.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── test
│   │   │   │   │       ├── airplay.bplist
│   │   │   │   │       ├── int64.bplist
│   │   │   │   │       ├── int64.xml
│   │   │   │   │       ├── iTunes-small.bplist
│   │   │   │   │       ├── parseTest.js
│   │   │   │   │       ├── sample1.bplist
│   │   │   │   │       ├── sample2.bplist
│   │   │   │   │       ├── uid.bplist
│   │   │   │   │       ├── utf16.bplist
│   │   │   │   │       └── utf16_chinese.plist
│   │   │   │   ├── brace-expansion
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── concat-map
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.markdown
│   │   │   │   │   └── test
│   │   │   │   │       └── map.js
│   │   │   │   ├── cordova-common
│   │   │   │   │   ├── appveyor.yml
│   │   │   │   │   ├── cordova-common.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   ├── RELEASENOTES.md
│   │   │   │   │   └── src
│   │   │   │   │       ├── ActionStack.js
│   │   │   │   │       ├── ConfigChanges
│   │   │   │   │       │   ├── ConfigChanges.js
│   │   │   │   │       │   ├── ConfigFile.js
│   │   │   │   │       │   ├── ConfigKeeper.js
│   │   │   │   │       │   └── munge-util.js
│   │   │   │   │       ├── ConfigParser
│   │   │   │   │       │   └── ConfigParser.js
│   │   │   │   │       ├── CordovaCheck.js
│   │   │   │   │       ├── CordovaError
│   │   │   │   │       │   ├── CordovaError.js
│   │   │   │   │       │   └── CordovaExternalToolErrorContext.js
│   │   │   │   │       ├── CordovaLogger.js
│   │   │   │   │       ├── events.js
│   │   │   │   │       ├── FileUpdater.js
│   │   │   │   │       ├── PlatformJson.js
│   │   │   │   │       ├── PluginInfo
│   │   │   │   │       │   ├── PluginInfo.js
│   │   │   │   │       │   └── PluginInfoProvider.js
│   │   │   │   │       ├── PluginManager.js
│   │   │   │   │       ├── superspawn.js
│   │   │   │   │       └── util
│   │   │   │   │           ├── addProperty.js
│   │   │   │   │           ├── plist-helpers.js
│   │   │   │   │           └── xml-helpers.js
│   │   │   │   ├── cordova-registry-mapper
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── tests
│   │   │   │   │       └── test.js
│   │   │   │   ├── elementtree
│   │   │   │   │   ├── CHANGES.md
│   │   │   │   │   ├── lib
│   │   │   │   │   │   ├── constants.js
│   │   │   │   │   │   ├── elementpath.js
│   │   │   │   │   │   ├── elementtree.js
│   │   │   │   │   │   ├── errors.js
│   │   │   │   │   │   ├── parser.js
│   │   │   │   │   │   ├── parsers
│   │   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   │   └── sax.js
│   │   │   │   │   │   ├── sprintf.js
│   │   │   │   │   │   ├── treebuilder.js
│   │   │   │   │   │   └── utils.js
│   │   │   │   │   ├── LICENSE.txt
│   │   │   │   │   ├── Makefile
│   │   │   │   │   ├── NOTICE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── tests
│   │   │   │   │       ├── data
│   │   │   │   │       │   ├── xml1.xml
│   │   │   │   │       │   └── xml2.xml
│   │   │   │   │       └── test-simple.js
│   │   │   │   ├── glob
│   │   │   │   │   ├── common.js
│   │   │   │   │   ├── glob.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── sync.js
│   │   │   │   ├── inflight
│   │   │   │   │   ├── inflight.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── inherits
│   │   │   │   │   ├── inherits_browser.js
│   │   │   │   │   ├── inherits.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── minimatch
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── minimatch.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── nopt
│   │   │   │   │   ├── bin
│   │   │   │   │   │   └── nopt.js
│   │   │   │   │   ├── examples
│   │   │   │   │   │   └── my-program.js
│   │   │   │   │   ├── lib
│   │   │   │   │   │   └── nopt.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── test
│   │   │   │   │       └── basic.js
│   │   │   │   ├── once
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── once.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── path-is-absolute
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── license
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── readme.md
│   │   │   │   ├── plist
│   │   │   │   │   ├── dist
│   │   │   │   │   │   ├── plist-build.js
│   │   │   │   │   │   ├── plist.js
│   │   │   │   │   │   └── plist-parse.js
│   │   │   │   │   ├── examples
│   │   │   │   │   │   └── browser
│   │   │   │   │   │       └── index.html
│   │   │   │   │   ├── History.md
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── lib
│   │   │   │   │   │   ├── build.js
│   │   │   │   │   │   └── parse.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── Makefile
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── properties-parser
│   │   │   │   │   ├── index.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── play-ground.js
│   │   │   │   │   └── README.markdown
│   │   │   │   ├── q
│   │   │   │   │   ├── CHANGES.md
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── q.js
│   │   │   │   │   ├── queue.js
│   │   │   │   │   └── README.md
│   │   │   │   ├── sax
│   │   │   │   │   ├── AUTHORS
│   │   │   │   │   ├── examples
│   │   │   │   │   │   ├── big-not-pretty.xml
│   │   │   │   │   │   ├── example.js
│   │   │   │   │   │   ├── get-products.js
│   │   │   │   │   │   ├── hello-world.js
│   │   │   │   │   │   ├── not-pretty.xml
│   │   │   │   │   │   ├── pretty-print.js
│   │   │   │   │   │   ├── shopping.xml
│   │   │   │   │   │   ├── strict.dtd
│   │   │   │   │   │   ├── switch-bench.js
│   │   │   │   │   │   ├── test.html
│   │   │   │   │   │   └── test.xml
│   │   │   │   │   ├── lib
│   │   │   │   │   │   └── sax.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── test
│   │   │   │   │       ├── buffer-overrun.js
│   │   │   │   │       ├── cdata-chunked.js
│   │   │   │   │       ├── cdata-end-split.js
│   │   │   │   │       ├── cdata-fake-end.js
│   │   │   │   │       ├── cdata.js
│   │   │   │   │       ├── cdata-multiple.js
│   │   │   │   │       ├── index.js
│   │   │   │   │       ├── issue-23.js
│   │   │   │   │       ├── issue-30.js
│   │   │   │   │       ├── issue-35.js
│   │   │   │   │       ├── issue-47.js
│   │   │   │   │       ├── issue-49.js
│   │   │   │   │       ├── parser-position.js
│   │   │   │   │       ├── script.js
│   │   │   │   │       ├── self-closing-child.js
│   │   │   │   │       ├── self-closing-child-strict.js
│   │   │   │   │       ├── self-closing-tag.js
│   │   │   │   │       ├── stray-ending.js
│   │   │   │   │       ├── trailing-non-whitespace.js
│   │   │   │   │       ├── unquoted.js
│   │   │   │   │       ├── xmlns-issue-41.js
│   │   │   │   │       ├── xmlns-rebinding.js
│   │   │   │   │       ├── xmlns-strict.js
│   │   │   │   │       ├── xmlns-unbound.js
│   │   │   │   │       ├── xmlns-xml-default-prefix-attribute.js
│   │   │   │   │       ├── xmlns-xml-default-prefix.js
│   │   │   │   │       └── xmlns-xml-default-redefine.js
│   │   │   │   ├── semver
│   │   │   │   │   ├── bin
│   │   │   │   │   │   └── semver
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── range.bnf
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── semver.js
│   │   │   │   ├── shelljs
│   │   │   │   │   ├── bin
│   │   │   │   │   │   └── shjs
│   │   │   │   │   ├── global.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── make.js
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   ├── RELEASE.md
│   │   │   │   │   ├── scripts
│   │   │   │   │   │   ├── generate-docs.js
│   │   │   │   │   │   └── run-tests.js
│   │   │   │   │   ├── shell.js
│   │   │   │   │   └── src
│   │   │   │   │       ├── cat.js
│   │   │   │   │       ├── cd.js
│   │   │   │   │       ├── chmod.js
│   │   │   │   │       ├── common.js
│   │   │   │   │       ├── cp.js
│   │   │   │   │       ├── dirs.js
│   │   │   │   │       ├── echo.js
│   │   │   │   │       ├── error.js
│   │   │   │   │       ├── exec.js
│   │   │   │   │       ├── find.js
│   │   │   │   │       ├── grep.js
│   │   │   │   │       ├── ln.js
│   │   │   │   │       ├── ls.js
│   │   │   │   │       ├── mkdir.js
│   │   │   │   │       ├── mv.js
│   │   │   │   │       ├── popd.js
│   │   │   │   │       ├── pushd.js
│   │   │   │   │       ├── pwd.js
│   │   │   │   │       ├── rm.js
│   │   │   │   │       ├── sed.js
│   │   │   │   │       ├── tempdir.js
│   │   │   │   │       ├── test.js
│   │   │   │   │       ├── toEnd.js
│   │   │   │   │       ├── to.js
│   │   │   │   │       └── which.js
│   │   │   │   ├── underscore
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   ├── underscore.js
│   │   │   │   │   ├── underscore-min.js
│   │   │   │   │   └── underscore-min.js.map
│   │   │   │   ├── unorm
│   │   │   │   │   ├── lib
│   │   │   │   │   │   └── unorm.js
│   │   │   │   │   ├── LICENSE.md
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   ├── wrappy
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   ├── README.md
│   │   │   │   │   └── wrappy.js
│   │   │   │   ├── xmlbuilder
│   │   │   │   │   ├── CHANGELOG.md
│   │   │   │   │   ├── lib
│   │   │   │   │   │   ├── index.js
│   │   │   │   │   │   ├── Utility.js
│   │   │   │   │   │   ├── XMLAttribute.js
│   │   │   │   │   │   ├── XMLCData.js
│   │   │   │   │   │   ├── XMLComment.js
│   │   │   │   │   │   ├── XMLDeclaration.js
│   │   │   │   │   │   ├── XMLDocType.js
│   │   │   │   │   │   ├── XMLDocumentCB.js
│   │   │   │   │   │   ├── XMLDocument.js
│   │   │   │   │   │   ├── XMLDTDAttList.js
│   │   │   │   │   │   ├── XMLDTDElement.js
│   │   │   │   │   │   ├── XMLDTDEntity.js
│   │   │   │   │   │   ├── XMLDTDNotation.js
│   │   │   │   │   │   ├── XMLElement.js
│   │   │   │   │   │   ├── XMLNode.js
│   │   │   │   │   │   ├── XMLProcessingInstruction.js
│   │   │   │   │   │   ├── XMLRaw.js
│   │   │   │   │   │   ├── XMLStreamWriter.js
│   │   │   │   │   │   ├── XMLStringifier.js
│   │   │   │   │   │   ├── XMLStringWriter.js
│   │   │   │   │   │   ├── XMLText.js
│   │   │   │   │   │   └── XMLWriterBase.js
│   │   │   │   │   ├── LICENSE
│   │   │   │   │   ├── package.json
│   │   │   │   │   └── README.md
│   │   │   │   └── xmldom
│   │   │   │       ├── changelog
│   │   │   │       ├── component.json
│   │   │   │       ├── dom.js
│   │   │   │       ├── dom-parser.js
│   │   │   │       ├── LICENSE
│   │   │   │       ├── __package__.js
│   │   │   │       ├── package.json
│   │   │   │       ├── readme.md
│   │   │   │       └── sax.js
│   │   │   ├── run
│   │   │   ├── run.bat
│   │   │   ├── version
│   │   │   └── version.bat
│   │   ├── CordovaLib
│   │   │   ├── AndroidManifest.xml
│   │   │   ├── build.gradle
│   │   │   ├── cordova.gradle
│   │   │   ├── project.properties
│   │   │   └── src
│   │   │       └── org
│   │   │           └── apache
│   │   │               └── cordova
│   │   │                   ├── AuthenticationToken.java
│   │   │                   ├── BuildHelper.java
│   │   │                   ├── CallbackContext.java
│   │   │                   ├── CallbackMap.java
│   │   │                   ├── Config.java
│   │   │                   ├── ConfigXmlParser.java
│   │   │                   ├── CordovaActivity.java
│   │   │                   ├── CordovaArgs.java
│   │   │                   ├── CordovaBridge.java
│   │   │                   ├── CordovaClientCertRequest.java
│   │   │                   ├── CordovaDialogsHelper.java
│   │   │                   ├── CordovaHttpAuthHandler.java
│   │   │                   ├── CordovaInterfaceImpl.java
│   │   │                   ├── CordovaInterface.java
│   │   │                   ├── CordovaPlugin.java
│   │   │                   ├── CordovaPreferences.java
│   │   │                   ├── CordovaResourceApi.java
│   │   │                   ├── CordovaWebViewEngine.java
│   │   │                   ├── CordovaWebViewImpl.java
│   │   │                   ├── CordovaWebView.java
│   │   │                   ├── CoreAndroid.java
│   │   │                   ├── engine
│   │   │                   │   ├── SystemCookieManager.java
│   │   │                   │   ├── SystemExposedJsApi.java
│   │   │                   │   ├── SystemWebChromeClient.java
│   │   │                   │   ├── SystemWebViewClient.java
│   │   │                   │   ├── SystemWebViewEngine.java
│   │   │                   │   └── SystemWebView.java
│   │   │                   ├── ExposedJsApi.java
│   │   │                   ├── ICordovaClientCertRequest.java
│   │   │                   ├── ICordovaCookieManager.java
│   │   │                   ├── ICordovaHttpAuthHandler.java
│   │   │                   ├── LOG.java
│   │   │                   ├── NativeToJsMessageQueue.java
│   │   │                   ├── PermissionHelper.java
│   │   │                   ├── PluginEntry.java
│   │   │                   ├── PluginManager.java
│   │   │                   ├── PluginResult.java
│   │   │                   ├── ResumeCallback.java
│   │   │                   └── Whitelist.java
│   │   ├── platform_www
│   │   │   ├── cordova.js
│   │   │   ├── cordova-js-src
│   │   │   │   ├── android
│   │   │   │   │   ├── nativeapiprovider.js
│   │   │   │   │   └── promptbasednativeapi.js
│   │   │   │   ├── exec.js
│   │   │   │   ├── platform.js
│   │   │   │   └── plugin
│   │   │   │       └── android
│   │   │   │           └── app.js
│   │   │   ├── cordova_plugins.js
│   │   │   └── plugins
│   │   │       ├── cordova-plugin-camera
│   │   │       │   └── www
│   │   │       │       ├── CameraConstants.js
│   │   │       │       ├── Camera.js
│   │   │       │       ├── CameraPopoverHandle.js
│   │   │       │       └── CameraPopoverOptions.js
│   │   │       ├── cordova-plugin-device
│   │   │       │   └── www
│   │   │       │       └── device.js
│   │   │       ├── cordova-plugin-ionic-keyboard
│   │   │       │   └── www
│   │   │       │       └── android
│   │   │       │           └── keyboard.js
│   │   │       └── cordova-plugin-splashscreen
│   │   │           └── www
│   │   │               └── splashscreen.js
│   │   ├── project.properties
│   │   ├── settings.gradle
│   │   └── wrapper.gradle
│   └── platforms.json
├── plugins
│   ├── android.json
│   ├── cordova-plugin-camera
│   │   ├── appium-tests
│   │   │   ├── android
│   │   │   │   └── android.spec.js
│   │   │   ├── helpers
│   │   │   │   └── cameraHelper.js
│   │   │   └── ios
│   │   │       └── ios.spec.js
│   │   ├── CONTRIBUTING.md
│   │   ├── doc
│   │   │   ├── de
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── es
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── fr
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── img
│   │   │   │   ├── android-fail.png
│   │   │   │   ├── android-success.png
│   │   │   │   ├── blackberry-fail.png
│   │   │   │   ├── blackberry-success.png
│   │   │   │   ├── browser-fail.png
│   │   │   │   ├── browser-success.png
│   │   │   │   ├── firefox-fail.png
│   │   │   │   ├── firefox-success.png
│   │   │   │   ├── fireos-fail.png
│   │   │   │   ├── fireos-success.png
│   │   │   │   ├── ios-fail.png
│   │   │   │   ├── ios-success.png
│   │   │   │   ├── ubuntu-fail.png
│   │   │   │   ├── ubuntu-success.png
│   │   │   │   ├── windows-fail.png
│   │   │   │   ├── windows-success.png
│   │   │   │   ├── wp8-fail.png
│   │   │   │   └── wp8-success.png
│   │   │   ├── it
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ja
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ko
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── pl
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ru
│   │   │   │   └── index.md
│   │   │   └── zh
│   │   │       ├── index.md
│   │   │       └── README.md
│   │   ├── jsdoc2md
│   │   │   └── TEMPLATE.md
│   │   ├── LICENSE
│   │   ├── NOTICE
│   │   ├── package.json
│   │   ├── plugin.xml
│   │   ├── README.md
│   │   ├── RELEASENOTES.md
│   │   ├── src
│   │   │   ├── android
│   │   │   │   ├── CameraLauncher.java
│   │   │   │   ├── CordovaUri.java
│   │   │   │   ├── ExifHelper.java
│   │   │   │   ├── FileHelper.java
│   │   │   │   └── xml
│   │   │   │       └── provider_paths.xml
│   │   │   ├── browser
│   │   │   │   └── CameraProxy.js
│   │   │   ├── ios
│   │   │   │   ├── CDVCamera.h
│   │   │   │   ├── CDVCamera.m
│   │   │   │   ├── CDVExif.h
│   │   │   │   ├── CDVJpegHeaderWriter.h
│   │   │   │   ├── CDVJpegHeaderWriter.m
│   │   │   │   ├── UIImage+CropScaleOrientation.h
│   │   │   │   └── UIImage+CropScaleOrientation.m
│   │   │   ├── osx
│   │   │   │   ├── CDVCamera.h
│   │   │   │   └── CDVCamera.m
│   │   │   └── windows
│   │   │       └── CameraProxy.js
│   │   ├── tests
│   │   │   ├── ios
│   │   │   │   ├── CDVCameraTest
│   │   │   │   │   ├── CDVCameraLibTests
│   │   │   │   │   │   ├── CameraTest.m
│   │   │   │   │   │   └── Info.plist
│   │   │   │   │   └── CDVCameraTest.xcodeproj
│   │   │   │   │       ├── project.pbxproj
│   │   │   │   │       ├── project.xcworkspace
│   │   │   │   │       │   ├── contents.xcworkspacedata
│   │   │   │   │       │   └── xcshareddata
│   │   │   │   │       │       └── CDVCameraTest.xccheckout
│   │   │   │   │       └── xcshareddata
│   │   │   │   │           └── xcschemes
│   │   │   │   │               ├── CDVCameraLibTests.xcscheme
│   │   │   │   │               └── CDVCameraLib.xcscheme
│   │   │   │   ├── CDVCameraTest.xcworkspace
│   │   │   │   │   ├── contents.xcworkspacedata
│   │   │   │   │   └── xcshareddata
│   │   │   │   │       ├── CDVCameraTest.xccheckout
│   │   │   │   │       └── xcschemes
│   │   │   │   │           └── CordovaLib.xcscheme
│   │   │   │   ├── doc
│   │   │   │   │   ├── de
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── es
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── fr
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── it
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── ja
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── ko
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── pl
│   │   │   │   │   │   └── README.md
│   │   │   │   │   └── zh
│   │   │   │   │       └── README.md
│   │   │   │   ├── package.json
│   │   │   │   └── README.md
│   │   │   ├── package.json
│   │   │   ├── plugin.xml
│   │   │   └── tests.js
│   │   ├── types
│   │   │   └── index.d.ts
│   │   └── www
│   │       ├── CameraConstants.js
│   │       ├── Camera.js
│   │       ├── CameraPopoverHandle.js
│   │       ├── CameraPopoverOptions.js
│   │       └── ios
│   │           └── CameraPopoverHandle.js
│   ├── cordova-plugin-device
│   │   ├── CONTRIBUTING.md
│   │   ├── doc
│   │   │   ├── de
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── es
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── fr
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── it
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ja
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ko
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── pl
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ru
│   │   │   │   └── index.md
│   │   │   └── zh
│   │   │       ├── index.md
│   │   │       └── README.md
│   │   ├── LICENSE
│   │   ├── NOTICE
│   │   ├── package.json
│   │   ├── plugin.xml
│   │   ├── README.md
│   │   ├── RELEASENOTES.md
│   │   ├── src
│   │   │   ├── android
│   │   │   │   └── Device.java
│   │   │   ├── browser
│   │   │   │   └── DeviceProxy.js
│   │   │   ├── ios
│   │   │   │   ├── CDVDevice.h
│   │   │   │   └── CDVDevice.m
│   │   │   ├── osx
│   │   │   │   ├── CDVDevice.h
│   │   │   │   └── CDVDevice.m
│   │   │   └── windows
│   │   │       └── DeviceProxy.js
│   │   ├── tests
│   │   │   ├── package.json
│   │   │   ├── plugin.xml
│   │   │   └── tests.js
│   │   ├── types
│   │   │   └── index.d.ts
│   │   └── www
│   │       └── device.js
│   ├── cordova-plugin-ionic-keyboard
│   │   ├── package.json
│   │   ├── plugin.xml
│   │   ├── README.md
│   │   ├── src
│   │   │   ├── android
│   │   │   │   └── IonicKeyboard.java
│   │   │   └── ios
│   │   │       ├── CDVIonicKeyboard.h
│   │   │       └── CDVIonicKeyboard.m
│   │   └── www
│   │       ├── android
│   │       │   └── keyboard.js
│   │       └── ios
│   │           └── keyboard.js
│   ├── cordova-plugin-ionic-webview
│   │   ├── LICENSE
│   │   ├── package.json
│   │   ├── plugin.xml
│   │   ├── README.md
│   │   ├── RELEASENOTES.md
│   │   └── src
│   │       ├── ios
│   │       │   ├── CDVWKProcessPoolFactory.h
│   │       │   ├── CDVWKProcessPoolFactory.m
│   │       │   ├── CDVWKWebViewEngine.h
│   │       │   ├── CDVWKWebViewEngine.m
│   │       │   ├── CDVWKWebViewUIDelegate.h
│   │       │   ├── CDVWKWebViewUIDelegate.m
│   │       │   ├── GCDWebServer
│   │       │   │   ├── Core
│   │       │   │   │   ├── GCDWebServerConnection.h
│   │       │   │   │   ├── GCDWebServerConnection.m
│   │       │   │   │   ├── GCDWebServerFunctions.h
│   │       │   │   │   ├── GCDWebServerFunctions.m
│   │       │   │   │   ├── GCDWebServer.h
│   │       │   │   │   ├── GCDWebServerHTTPStatusCodes.h
│   │       │   │   │   ├── GCDWebServer.m
│   │       │   │   │   ├── GCDWebServerPrivate.h
│   │       │   │   │   ├── GCDWebServerRequest.h
│   │       │   │   │   ├── GCDWebServerRequest.m
│   │       │   │   │   ├── GCDWebServerResponse.h
│   │       │   │   │   └── GCDWebServerResponse.m
│   │       │   │   ├── Requests
│   │       │   │   │   ├── GCDWebServerDataRequest.h
│   │       │   │   │   ├── GCDWebServerDataRequest.m
│   │       │   │   │   ├── GCDWebServerFileRequest.h
│   │       │   │   │   ├── GCDWebServerFileRequest.m
│   │       │   │   │   ├── GCDWebServerMultiPartFormRequest.h
│   │       │   │   │   ├── GCDWebServerMultiPartFormRequest.m
│   │       │   │   │   ├── GCDWebServerURLEncodedFormRequest.h
│   │       │   │   │   └── GCDWebServerURLEncodedFormRequest.m
│   │       │   │   └── Responses
│   │       │   │       ├── GCDWebServerDataResponse.h
│   │       │   │       ├── GCDWebServerDataResponse.m
│   │       │   │       ├── GCDWebServerErrorResponse.h
│   │       │   │       ├── GCDWebServerErrorResponse.m
│   │       │   │       ├── GCDWebServerFileResponse.h
│   │       │   │       ├── GCDWebServerFileResponse.m
│   │       │   │       ├── GCDWebServerStreamedResponse.h
│   │       │   │       └── GCDWebServerStreamedResponse.m
│   │       │   ├── LICENSE
│   │       │   └── wk-plugin.js
│   │       └── www
│   │           └── ios
│   │               └── ios-wkwebview-exec.js
│   ├── cordova-plugin-splashscreen
│   │   ├── CONTRIBUTING.md
│   │   ├── doc
│   │   │   ├── de
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── es
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── fr
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── it
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ja
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ko
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── pl
│   │   │   │   ├── index.md
│   │   │   │   └── README.md
│   │   │   ├── ru
│   │   │   │   └── index.md
│   │   │   └── zh
│   │   │       ├── index.md
│   │   │       └── README.md
│   │   ├── LICENSE
│   │   ├── NOTICE
│   │   ├── package.json
│   │   ├── plugin.xml
│   │   ├── README.md
│   │   ├── RELEASENOTES.md
│   │   ├── src
│   │   │   ├── android
│   │   │   │   └── SplashScreen.java
│   │   │   ├── browser
│   │   │   │   └── SplashScreenProxy.js
│   │   │   ├── ios
│   │   │   │   ├── CDVSplashScreen.h
│   │   │   │   ├── CDVSplashScreen.m
│   │   │   │   ├── CDVViewController+SplashScreen.h
│   │   │   │   └── CDVViewController+SplashScreen.m
│   │   │   └── wp
│   │   │       ├── ResolutionHelper.cs
│   │   │       └── SplashScreen.cs
│   │   ├── tests
│   │   │   ├── ios
│   │   │   │   ├── CDVSplashScreenTest
│   │   │   │   │   ├── CDVSplashScreenLibTests
│   │   │   │   │   │   ├── ImageNameTestDelegates.h
│   │   │   │   │   │   ├── ImageNameTestDelegates.m
│   │   │   │   │   │   ├── ImageNameTest.m
│   │   │   │   │   │   └── Info.plist
│   │   │   │   │   └── CDVSplashScreenTest.xcodeproj
│   │   │   │   │       ├── project.pbxproj
│   │   │   │   │       ├── project.xcworkspace
│   │   │   │   │       │   ├── contents.xcworkspacedata
│   │   │   │   │       │   └── xcshareddata
│   │   │   │   │       │       └── CDVSplashScreenTest.xccheckout
│   │   │   │   │       └── xcshareddata
│   │   │   │   │           └── xcschemes
│   │   │   │   │               ├── CDVSplashScreenLibTests.xcscheme
│   │   │   │   │               └── CDVSplashScreenLib.xcscheme
│   │   │   │   ├── CDVSplashScreenTest.xcworkspace
│   │   │   │   │   ├── contents.xcworkspacedata
│   │   │   │   │   └── xcshareddata
│   │   │   │   │       ├── CDVSplashScreenTest.xccheckout
│   │   │   │   │       └── xcschemes
│   │   │   │   │           └── CordovaLib.xcscheme
│   │   │   │   ├── doc
│   │   │   │   │   ├── de
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── es
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── fr
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── it
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── ja
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── ko
│   │   │   │   │   │   └── README.md
│   │   │   │   │   ├── pl
│   │   │   │   │   │   └── README.md
│   │   │   │   │   └── zh
│   │   │   │   │       └── README.md
│   │   │   │   ├── package.json
│   │   │   │   └── README.md
│   │   │   ├── package.json
│   │   │   ├── plugin.xml
│   │   │   └── tests.js
│   │   ├── types
│   │   │   └── index.d.ts
│   │   └── www
│   │       ├── splashscreen.js
│   │       └── windows
│   │           └── SplashScreenProxy.js
│   ├── cordova-plugin-whitelist
│   │   ├── CONTRIBUTING.md
│   │   ├── doc
│   │   │   ├── de
│   │   │   │   └── README.md
│   │   │   ├── es
│   │   │   │   └── README.md
│   │   │   ├── fr
│   │   │   │   └── README.md
│   │   │   ├── it
│   │   │   │   └── README.md
│   │   │   ├── ja
│   │   │   │   └── README.md
│   │   │   ├── ko
│   │   │   │   └── README.md
│   │   │   ├── pl
│   │   │   │   └── README.md
│   │   │   └── zh
│   │   │       └── README.md
│   │   ├── LICENSE
│   │   ├── NOTICE
│   │   ├── package.json
│   │   ├── plugin.xml
│   │   ├── README.md
│   │   ├── RELEASENOTES.md
│   │   └── src
│   │       └── android
│   │           └── WhitelistPlugin.java
│   └── fetch.json
├── README.md
├── resources
│   ├── android
│   │   ├── icon
│   │   │   ├── drawable-hdpi-icon.png
│   │   │   ├── drawable-ldpi-icon.png
│   │   │   ├── drawable-mdpi-icon.png
│   │   │   ├── drawable-xhdpi-icon.png
│   │   │   ├── drawable-xxhdpi-icon.png
│   │   │   └── drawable-xxxhdpi-icon.png
│   │   └── splash
│   │       ├── drawable-land-hdpi-screen.png
│   │       ├── drawable-land-ldpi-screen.png
│   │       ├── drawable-land-mdpi-screen.png
│   │       ├── drawable-land-xhdpi-screen.png
│   │       ├── drawable-land-xxhdpi-screen.png
│   │       ├── drawable-land-xxxhdpi-screen.png
│   │       ├── drawable-port-hdpi-screen.png
│   │       ├── drawable-port-ldpi-screen.png
│   │       ├── drawable-port-mdpi-screen.png
│   │       ├── drawable-port-xhdpi-screen.png
│   │       ├── drawable-port-xxhdpi-screen.png
│   │       └── drawable-port-xxxhdpi-screen.png
│   ├── icon.png
│   ├── icon.png.md5
│   ├── ios
│   │   ├── icon
│   │   │   ├── icon-1024.png
│   │   │   ├── icon-108@2x.png
│   │   │   ├── icon-20@2x.png
│   │   │   ├── icon-20@3x.png
│   │   │   ├── icon-20.png
│   │   │   ├── icon-24@2x.png
│   │   │   ├── icon-27.5@2x.png
│   │   │   ├── icon-29@2x.png
│   │   │   ├── icon-29@3x.png
│   │   │   ├── icon-29.png
│   │   │   ├── icon@2x.png
│   │   │   ├── icon-40@2x.png
│   │   │   ├── icon-40@3x.png
│   │   │   ├── icon-40.png
│   │   │   ├── icon-44@2x.png
│   │   │   ├── icon-50@2x.png
│   │   │   ├── icon-50.png
│   │   │   ├── icon-60@2x.png
│   │   │   ├── icon-60@3x.png
│   │   │   ├── icon-60.png
│   │   │   ├── icon-72@2x.png
│   │   │   ├── icon-72.png
│   │   │   ├── icon-76@2x.png
│   │   │   ├── icon-76.png
│   │   │   ├── icon-83.5@2x.png
│   │   │   ├── icon-86@2x.png
│   │   │   ├── icon-98@2x.png
│   │   │   ├── icon.png
│   │   │   ├── icon-small@2x.png
│   │   │   ├── icon-small@3x.png
│   │   │   └── icon-small.png
│   │   └── splash
│   │       ├── Default-1792h~iphone.png
│   │       ├── Default-2436h.png
│   │       ├── Default-2688h~iphone.png
│   │       ├── Default@2x~iphone.png
│   │       ├── Default@2x~universal~anyany.png
│   │       ├── Default-568h@2x~iphone.png
│   │       ├── Default-667h.png
│   │       ├── Default-736h.png
│   │       ├── Default~iphone.png
│   │       ├── Default-Landscape-1792h~iphone.png
│   │       ├── Default-Landscape-2436h.png
│   │       ├── Default-Landscape-2688h~iphone.png
│   │       ├── Default-Landscape@2x~ipad.png
│   │       ├── Default-Landscape-736h.png
│   │       ├── Default-Landscape~ipad.png
│   │       ├── Default-Landscape@~ipadpro.png
│   │       ├── Default-Portrait@2x~ipad.png
│   │       ├── Default-Portrait~ipad.png
│   │       └── Default-Portrait@~ipadpro.png
│   ├── README.md
│   ├── splash.png
│   └── splash.png.md5
├── src
│   ├── app
│   │   ├── app.component.ts
│   │   ├── app.html
│   │   ├── app.module.ts
│   │   ├── app.scss
│   │   └── main.ts
│   ├── assets
│   │   ├── icon
│   │   │   └── favicon.ico
│   │   └── imgs
│   │       └── logo.png
│   ├── index.html
│   ├── manifest.json
│   ├── pages
│   │   └── home
│   │       ├── home.html
│   │       ├── home.scss
│   │       └── home.ts
│   ├── service-worker.js
│   └── theme
│       └── variables.scss
├── structure.txt
├── tsconfig.json
├── tslint.json
└── www
    ├── assets
    │   ├── fonts
    │   │   ├── ionicons.eot
    │   │   ├── ionicons.scss
    │   │   ├── ionicons.svg
    │   │   ├── ionicons.ttf
    │   │   ├── ionicons.woff
    │   │   ├── ionicons.woff2
    │   │   ├── noto-sans-bold.ttf
    │   │   ├── noto-sans-bold.woff
    │   │   ├── noto-sans-regular.ttf
    │   │   ├── noto-sans-regular.woff
    │   │   ├── noto-sans.scss
    │   │   ├── roboto-bold.ttf
    │   │   ├── roboto-bold.woff
    │   │   ├── roboto-bold.woff2
    │   │   ├── roboto-light.ttf
    │   │   ├── roboto-light.woff
    │   │   ├── roboto-light.woff2
    │   │   ├── roboto-medium.ttf
    │   │   ├── roboto-medium.woff
    │   │   ├── roboto-medium.woff2
    │   │   ├── roboto-regular.ttf
    │   │   ├── roboto-regular.woff
    │   │   ├── roboto-regular.woff2
    │   │   └── roboto.scss
    │   ├── icon
    │   │   └── favicon.ico
    │   └── imgs
    │       └── logo.png
    ├── build
    │   ├── main.css
    │   ├── main.css.map
    │   ├── main.js
    │   ├── main.js.map
    │   ├── polyfills.js
    │   ├── sw-toolbox.js
    │   ├── vendor.js
    │   └── vendor.js.map
    ├── index.html
    ├── manifest.json
    └── service-worker.js

312 directories, 880 files

```
**The end**
