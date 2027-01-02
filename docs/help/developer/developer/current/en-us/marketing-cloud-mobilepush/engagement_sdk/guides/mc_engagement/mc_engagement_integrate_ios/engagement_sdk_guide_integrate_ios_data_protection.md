---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64bbb827de513cc0c203e7238edf6b5514b1fcb27867af7a2f5b836f7e7171dc
title: iOS Data Protection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios/engagement_sdk_guide_integrate_ios_data_protection.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_data_protection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec6cb6fb33c73cb3e0fadb7020e0ea590c7b005c45debcd27232b1cc279811a7
products:
  - Marketing Cloud Engagement
---
# iOS Data Protection

The Salesforce Engagement SDK requires access to files on the iOS device file system. Some iOS Data Protection modes can prevent the SDK from accessing the needed files at certain times. During normal operation, the SDK requires access to files while running in the foreground and while running in the background. If the SDK can’t access these files because it’s prohibited by the iOS Data Protection mode, the SDK logs an error.

By default, the SDK sets the file protection type to `NSFileProtectionCompleteUntilFirstUserAuthentication`. With this file protection type, files are stored in an encrypted format on disk and can’t be read from or written to until the user unlocks the device for the first time. In version 8.0.9 or later of the SDK, the SDK retains the default protection type (`NSFileProtectionCompleteUntilFirstUserAuthentication`). It also provides the capability to override the file protection type within the consuming application. Specify a different file protection type, such as `NSFileProtectionComplete` and `NSFileProtectionCompleteUnlessOpen`, if your application requires it.

## SDK Behavior by Protection Level

iOS Data Protection affects the SDK as described in this table.

| iOS Data Protection Level                | SDK Behavior                                                      |
| ---------------------------------------- | ----------------------------------------------------------------- |
| No protection                            | SDK works in the foreground and background                        |
| Complete until first user authentication | SDK works in the foreground and background after the first unlock |
| Complete unless open                     | SDK works in the foreground and background after the first unlock |
| Complete                                 | SDK works only in the foreground after the device is unlocked     |

## Override the File Protection Type

The following example shows how you can override the file protection type.

```swift
SFMCSdk.setFileProtectionType(fileProtectionType: .completeUntilFirstUserAuthentication)
```

For an additional example of overriding the file protection type, see the [learning application](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/blob/spm/examples/LearningApp/LearningApp/AppDelegate.swift#L58).

## Handle Configuration Issues

If you configure iOS data protection such that the file system isn’t accessible during the SDK configuration call, the SDK retries the call for up to 5 seconds. This retry period allows time for a user to unlock the device and make the file system accessible. If the user doesn’t unlock the device within 5 seconds, an error object is returned describing the error, and the configuration call fails, returning `false`. In this case, the SDK isn’t configured. Don’t attempt to access SDK methods until the `configure` method returns `true`. The `error` object returns the error code `configureDatabaseAccessError`.

## Handle Foreground and Background Operation Issues

Some features of the SDK require access to the file system when the app transitions to the foreground or to the background. Foreground operations include retrieving messages for inbox messaging, location messaging, and sending analytic information back to Marketing Cloud Engagement. Background operations include sending analytic information to Marketing Cloud Engagement. If you enable any of these features via configuration, select an appropriate iOS Data Protection mode.

**note:** If the `FileProtectionType` is `NSFileProtectionComplete` and the application goes to the background, `NSSQLiteErrorDomain` errors can appear in logs.
