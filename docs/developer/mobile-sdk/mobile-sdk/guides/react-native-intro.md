---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9da7059d7f3106a66b0bc6e6285a67a2645f507c7d22c0b79fada074fbcaf579
title: React Native Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/react-native-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/react-native-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 402ec44377a8c57bfedbd5e8bf640df285f50c6633024d9c5f206161821feb8c
products:
  - Mobile App
---
# React Native Development

React Native is a cross-platform framework that lets you build mobile apps using JavaScript and TypeScript while rendering fully native UI components on both iOS and Android. Mobile SDK ships first-class React Native support, giving you access to Salesforce authentication, SmartStore offline storage, MobileSync data sync, and other native SDK capabilities — all from a shared JavaScript codebase.

Mobile SDK offers three types of mobile apps:

- **Native apps** provide the best user experience and performance, but require separate codebases for iOS and Android.
- **Hybrid apps** share JavaScript and stylesheets across platforms but rely on a web view, which can limit the user experience.
- **React Native apps** combine cross-platform JavaScript development with the look, feel, and performance of a native app.

React Native gives you the best of both worlds:

- Use flexible, widely known web technologies (TypeScript/JavaScript, stylesheets, and JSX markup) for layout and styling.
- All views are rendered natively, so your customers get the experience of a native app.
- Hot reloading lets you see code changes without a full recompile.
- Debug with standard developer tools or React DevTools.

## Versions

Mobile SDK 14.0 uses React Native 0.86.0. You can find source code and release notes at [github.com/facebook/react-native/releases/](https://github.com/facebook/react-native/releases/) under the 0.86.0 tag.

## New Architecture in Mobile SDK 14.0

Mobile SDK 14.0 requires the React Native New Architecture. The legacy bridge (`RCTBridge`) was removed in React Native 0.82 and is no longer supported.

The New Architecture replaces the JSON-based asynchronous bridge with JSI (JavaScript Interface), a synchronous C++ layer that lets JavaScript call native code directly — eliminating serialization overhead and enabling TurboModules (lazy-loaded native modules) and Fabric (the new rendering system). The result is faster startup, lower latency on native calls, and more responsive UIs.

There is no opt-out. All Mobile SDK 14.0 React Native apps run on the New Architecture.

## JavaScript Engine

Mobile SDK 14.0 uses Hermes as the JavaScript engine on both iOS and Android. Hermes is optimized for mobile: it pre-compiles JavaScript to bytecode at build time, which reduces startup time and memory usage compared to V8 or JavaScriptCore.

## Getting Started

Your best bet for getting started is the React Native [Trailhead module](https://trailhead.salesforce.com/trails/mobile_sdk_intro/modules/mobile_sdk_react_native).

## Set Up Your React Native Development Environment

Mobile SDK provides `forcereact`, a command-line tool for creating React Native projects from template apps. To use it, install the following prerequisites.

### Prerequisites

| Requirement           | Minimum version      |
| --------------------- | -------------------- |
| Node.js               | 22                   |
| npm                   | bundled with Node 22 |
| git                   | any recent version   |
| **iOS**               |                      |
| Xcode                 | 16                   |
| iOS deployment target | 18.0                 |
| CocoaPods             | latest               |
| **Android**           |                      |
| Android Studio        | latest               |
| Android minSdk        | 31 (Android 12.0)    |
| Java                  | 17                   |

On a macOS machine you can develop for both iOS and Android. On Windows, you can develop for Android only.

### Install git

To check if git is already installed, run `git version` at the command prompt. If you get a "command not found" error, download and install git from [git-scm.com/downloads](https://git-scm.com/downloads).

### Install Node.js

To check if Node.js is already installed, run `node -v`. If you get a "command not found" error, or your version is below 22, download and install Node.js from [nodejs.org](https://nodejs.org/en/).

### Install forcereact

```nolang
npm install -g forcereact
```

## TypeScript

TypeScript is the default language for Mobile SDK React Native projects. The standard template generates a TypeScript project with full type definitions for all Mobile SDK APIs. JavaScript (ES2015+) is still supported if you prefer it.
