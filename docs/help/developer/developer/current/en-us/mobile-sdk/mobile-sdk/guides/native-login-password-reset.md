---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e360fc0e636e58c72540fb47834e057350d382b163de6f2ea60cf34b55574bf6
title: Native Password Reset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/native-login-password-reset.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/native-login-password-reset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e23611a78eda3b6a4bf76adb1de125f049ef14d6e6dd7384baa661a01c8199f8
products:
  - Mobile App
---
# Native Password Reset

With the Headless Forgot Password Flow, users can reset the password for their account by using a front-end experience that you customize. On the back end, your app calls the Headless Identity API’s Forgot Password Flow via an Experience Cloud site to reset the user’s password.

## Before You Begin

Before you set up a password reset flow, make sure that you completed the steps in [Native Passwordless Login](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/native-login-passwordless.md). 

## Request a One-Time Password

To start the password reset flow, request the delivery of a one-time password with this method from the native login manager object. 

### iOS

```
    SalesforceManager.shared.nativeLoginManager()
      .startPasswordReset(
        username: "your-username",
        reCaptchaToken: "your-recaptcha-token")
```

### Android

```
    nativeLoginManager
      .startPasswordReset(
        username = "your-username",
        reCaptchaToken = "your-recaptcha-token")
```

## Submit Password Reset Request

To reset the user’s password, use this method from the native login manager object. 

### iOS

```
    SalesforceManager.shared.nativeLoginManager()
      .completePasswordReset(
        username: "your-username",
        otp: "your-otp",
        newPassword: "your-password")
```

### Android

```
    nativeLoginManager
      .completePasswordReset(
        username = "your-username",
        otp = "your-otp",
        newPassword = "your-password")
```

For working examples of Headless Passwordless Login Flow on Mobile SDK, see the [iOSNativeLoginTemplate](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/dev/iOSNativeLoginTemplate) or the [AndroidNativeLoginTemplate](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/dev/AndroidNativeLoginTemplate) on GitHub.
