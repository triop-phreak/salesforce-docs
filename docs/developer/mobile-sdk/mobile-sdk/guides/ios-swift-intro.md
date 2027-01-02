---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddf36335355699506621a7cf8887071892b6bf8fa5bd7d5f750a503342c4bd5f
title: Using Swift with Salesforce Mobile SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/ios-swift-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-swift-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c44647bb36118458f34b1a1c37199200819e3b32f2b0da709af7fd98713c7b37
products:
  - Mobile App
---
# Using Swift with Salesforce Mobile SDK

## Creating Swift Apps

To create Mobile SDK Swift projects, you can assemble the pieces manually, or you can use the `forceios create` command. With forceios, specify `native_swift` as the application type, or simply press `Return`. For example:

```swift
forceios create
Enter your application type (native, native_swift, leave empty for native_swift): <PRESS RETURN>
Enter your application name: TestSwift
Enter your package name: com.bestapps.swift
Enter your organization name (Acme, Inc.): BestApps, Inc.
Enter output directory for your app (leave empty for the current directory): TestSwift
```

For manual app creation steps, see [Creating an iOS Swift Project Manually](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-project-manual.md).

## Swift API Naming

In Mobile SDK, Swift methods and classes closely follow the related Objective-C API signatures. However, to facilitate calling Objective-C APIs, Mobile SDK defines Swift-friendly names for most methods and parameters. When Mobile SDK defines a custom Swift name, it appears in the Objective-C header file with the tag `NS_SWIFT_NAME` immediately following the Objective-C method declaration. Here’s an example method declaration:

```swift

- (nullable SFSyncState*) reSyncByName:(NSString*)syncName
                           updateBlock:(SFSyncSyncManagerUpdateBlock)updateBlock
                           NS_SWIFT_NAME(reSync(named:onUpdate:));

```

With class and protocol names, the declaration comes before the class declaration:

```swift
NS_SWIFT_NAME(RestClient)
@interface SFRestAPI : NSObject
```

If an Objective-C API is not available in Swift, you’ll see the tag `NS_SWIFT_UNAVAILABLE("")` next to the API declaration.

Most Swift class names are simply the Objective-C name without the “SF” prefix, but there are some refinements as well. For example, `SFRestAPI` equates to `RestClient` in Swift. Here are some noteworthy examples.

| Objective-C            | Swift                |
| ---------------------- | -------------------- |
| `SalesforceSDKManager` | `SalesforceManager`  |
| `SFUserAccountManager` | `UserAccountManager` |
| `SFRestAPI`            | `RestClient`         |
| `SFSmartStore`         | `SmartStore`         |
| `SFMobileSync*`        | `MobileSync`\*       |
