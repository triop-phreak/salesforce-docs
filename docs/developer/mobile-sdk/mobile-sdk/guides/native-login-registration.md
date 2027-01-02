---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 467757f1d4ec919c371ec793ed99f1ca36c6f55b9efb96b25662ccc0ab3d69a9
title: Native User Registration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/native-login-registration.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/native-login-registration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50d4a45dcea1a9160cc3be9d45475ed591b52db323a4b48373279ce59baf3656
products:
  - Mobile App
---
# Native User Registration

With the Headless Registration Flow, users can register for a new account by using a front-end experience that you customize. On the back end, your app calls the Headless Registration API via an Experience Cloud site to register and log the user in.

## Before You Begin

Before you set up a user registration flow, make sure that you completed the steps in [Native Passwordless Login](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/native-login-passwordless.md). 

## Request a One-Time Password

To start the user registration flow, request the delivery of a one-time password with this method from the native login manager object. 

### iOS

```
SalesforceManager.shared.nativeLoginManager()
      .startRegistration(
        email: "your-email",
        firstName: "your-first-name",
        lastName: "your-last-name",
        username: "your-username",
        newPassword: "your-password",
        reCaptchaToken: "your-recaptcha-token",
        otpVerificationMethod: "your-verification-method")
```

### Android

```
    nativeLoginManager
      .startRegistration(
        email: "your-email",
        firstName: "your-first-name",
        lastName: "your-last-name",
        username: "your-username",
        newPassword: "your-password",
        reCaptchaToken: "your-recaptcha-token",
        otpVerificationMethod: "your-verification-method")
```

## Log the User In

To complete the registration request, log the new user in with this method from the native login manager object. 

### iOS

```
    SalesforceManager.shared.nativeLoginManager()
      .completeRegistration(
        otp: "your-otp",
        requestIdentifier: "your-request-id",
        otpVerificationMethod: "your-verification-method")
```

### Android

```
    nativeLoginManager
      .completeRegistration(
        otp: "your-otp",
        requestIdentifier: "your-request-id",
        otpVerificationMethod: "your-verification-method")
```

For working examples of Headless Passwordless Login Flow on Mobile SDK, see the [iOSNativeLoginTemplate](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/dev/iOSNativeLoginTemplate) or the [AndroidNativeLoginTemplate](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/dev/AndroidNativeLoginTemplate) on GitHub.
