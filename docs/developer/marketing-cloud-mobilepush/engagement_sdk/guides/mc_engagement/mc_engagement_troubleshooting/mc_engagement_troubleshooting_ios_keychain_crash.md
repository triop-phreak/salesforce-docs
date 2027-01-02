---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59a7745ffbfc25b69e2a16d2a195768fc3262bde4e13f25f742e64233eae0d6b
title: Keychain Crash
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_troubleshooting/mc_engagement_troubleshooting_ios_keychain_crash.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_troubleshooting_ios_keychain_crash.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ea9c8207565597d3a4f6d1d94f36970e114841d877f08523f22dd75a7eef824
products:
  - Marketing Cloud Engagement
---
# Keychain Crash

**important:** This troubleshooting guidance applies only to MobilePush SDK for iOS versions 8.0.13 and earlier.

Fatal Keychain Access exceptions occur if an application with an active SDK integration tries to access Keychain on a locked device secured with Face ID or passcode-based authentication. iOS Data Protection modes prevent the SDK from accessing these files.

These sections describe common Keychain Access exceptions and provide guidance on resolving them.

- [Common `errSecInteractionNotAllowed` Exceptions](#common-errsecinteractionnotallowed-exceptions)
- [Unknown status code (-34018)](#unknown-status-code--34018)

## Common `errSecInteractionNotAllowed` Exceptions

These are common occurrences of the `errSecInteractionNotAllowed` exception:

- `Fatal Exception: com.salesforce.security.keychainException dictionaryItemFromKeychain: Error attempting to look up keychain item: errSecInteractionNotAllowed`
- `Fatal Exception: com.salesforce.security.keychainException setObject:forKey:: Error saving value to the keychain: errSecInteractionNotAllowed.`
- `Fatal Exception: com.salesforce.security.keychainException writeToKeychain: Error adding keychain item: errSecInteractionNotAllowed.`

To resolve `errSecInteractionNotAllowed` exceptions, follow these steps.

- Upgrade to SDK for iOS version 8.0.8 or later and Marketing Cloud SDK version 1.0.6 or later.
- Before initializing the SDK, set the `setKeychainAccessErrorsAreFatal` method to `false`.

  ```swift
  SFMCSdk.setKeychainAccessErrorsAreFatal(errorsAreFatal: false)
  ```

  Setting this property to `false` logs the exception to the console instead of causing the app to crash.

## Unknown Status Code (-34018)

You can encounter an error message that indicates a keychain access issue along with an unknown status code `(-34018)`.

```
Terminating app due to uncaught exception 'com.salesforce.security.keychainException',
reason: 'dictionaryItemFromKeychain: Error attempting to look up keychain item:
Unknown status code (-34018)'
```

To resolve this issue, enable **Keychain Sharing** in the **Signing & Capabilities** pane in Xcode. When you enable Keychain Sharing, you don’t need to add identifiers specific to the SDK.

## Related Items

For an example of an ideal SDK implementation on iOS, see the [iOS LearningApp](https://github.com/salesforce-marketingcloud/MarketingCloudSDK-iOS/tree/spm/examples/LearningApp).

Not all the code used in the LearningApp is required. Depending on your app, you can decide which parts to implement and which to ignore.
