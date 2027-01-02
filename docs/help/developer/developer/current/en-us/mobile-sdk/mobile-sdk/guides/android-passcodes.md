---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dec6c391d9d0579aaa68866832fae47ee252f521b3668513bd9aea80672036f7
title: Using Passcodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-passcodes.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-passcodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97129dc529cce3672e77c2a96a9c315c4718d60c1dbf1fe6cf3a605500714633
products:
  - Mobile App
---
# Using Passcodes

Passcodes are customer-defined tokens that can provide an extra layer of login security for your app. Optionally, a Salesforce administrator can set the external client app or connected app to require a passcode after login. This setting, for example, requires a backgrounded app to prompt for a passcode when it returns to the foreground. When the external client app or connected app requires a mobile app passcode, Mobile SDK 9.2 and later use the device system passcode.

To verify a passcode, Mobile SDK presents a lock screen that uses the customer’s configured verification mode—for example, biometric, pattern, PIN, or password. If no device passcode has been set, Mobile SDK prompts the customer to create one using any secure input mode supported by the device. If the external client app or connected app doesn’t require a mobile passcode, Mobile SDK skips the passcode verification step. Mobile SDK handles all login and passcode lock screens and the authentication handshake. Your app doesn’t have to do anything to display these screens.

## Mobile Passcode Policies

Each Mobile SDK app hard-codes an external client app or connected app’s consumer key and OAuth callback URL from a specific Salesforce org. Mobile SDK honors the configurable passcode requirement in that org’s designated external client app or connected app. Beginning in version 9.2, Mobile SDK ignores org settings such as PIN length, and instead relies on device configuration. Similarly, incorrect passcode entries are handled according to the standard procedure of the mobile operating system.

**note:** Beginning in version 9.2, Mobile SDK ignored the **Lock App After** setting in the org’s Connected App, in favor of the device’s configuration for locking the device after it’s been idle. In version 10.1.1 and later, Mobile SDK again respects the **Lock App After** Connected App setting. When set, the mobile app locks after it has been in the background for longer than the timeout period. Locking occurs when the mobile app is activated. Unlocking the app remains the same.

If a customer uses the app to log into a different org, Mobile SDK can’t retrieve the designated external client app or connected app settings. Therefore, that customer never encounters the passcode prompt.

## Multi-User Behavior of the Lock Screen

When multiple users are logged into the same app on the same device, the lock screen behaves as follows.

1.  When resuming an app that requires passcode, the customer is first prompted by a lock screen to authenticate through the mobile operating system.
2.  If the customer cancels authentication, **Logout** and **Retry Unlock** buttons appear on the lock screen.
3.  The **Logout** button works only for customers that require the lock screen.
4.  If the last user that requires the lock screen logs out, Mobile SDK no longer shows the lock screen.

## Disabling Biometric Identification

Apps built with Mobile SDK 9.2 and later ignore biometric settings from Salesforce external client apps or connected apps. Instead, customers can configure the authentication mode themselves in device settings.


## See Also

- [Biometric Authentication](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/biometric-auth.md)
