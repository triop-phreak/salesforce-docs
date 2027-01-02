---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9265f06ca7eb4af7edbdc8845790bad561381bb4ddd3915b37e8e77277ebc9cb
title: React Native Sample Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/sample-apps-react-native.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/sample-apps-react-native.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57282004aa6bb691791074de36e5beca498a496e43aabf742e6592e0dd4bd521
products:
  - Mobile App
---
# React Native Sample Apps

You can use template apps with `forcereact create` or `forcereact createwithtemplate` to spawn Mobile SDK “starter” apps. Find these samples in the [github.com/forcedotcom/SalesforceMobileSDK-Templates](https://github.com/forcedotcom/SalesforceMobileSDK-Templates) repo.

- Used by forcereact create

  - :
    - **ReactNativeTypeScriptTemplate** (recommended): Standard React Native template, written in TypeScript. Default app type for the `forcereact create` command. When `forcereact create` prompts for app type, press `Return` or enter `react_native_typescript`.
    - **ReactNativeTemplate**: React Native template written in plain JavaScript (legacy; not recommended for new projects). When `forcereact create` prompts for app type, enter `react_native`.

- For use with forcereact createwithtemplate

  - :
    - **ReactNativeDeferredTemplate**: Demonstrates how to used deferred login in a React Native app. When `forcereact createwithtemplate` prompts for the repo URI, enter `ReactNativeDeferredTemplate`.
    - **MobileSyncExplorerReactNative**: Provides a comprehensive example of Mobile Sync usage. When `forcereact createwithtemplate` prompts for the repo URI, enter `MobileSyncExplorerReactNative`.
