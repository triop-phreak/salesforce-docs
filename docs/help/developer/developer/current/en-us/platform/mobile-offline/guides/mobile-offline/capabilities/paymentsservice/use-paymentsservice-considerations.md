---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1a05c6b32e956aed4fb3cf27e998a46c9ae952066f72aa9bad09e52f9a591a6
title: Considerations and Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/paymentsservice/use-paymentsservice-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-paymentsservice-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a98ccecf6d5032feeb3a9158023fd2f3283f86bc99933be95a48322de063d23
products:
  - Mobile App
---

# Considerations and Limitations

Consider these guidelines and limitations when developing features that use the PaymentsService API.

**PaymentsService Considerations**

Be aware of the following considerations when using PaymentsService in your Lightning app.

- PaymentsService is built on top of mobile operating system and device features. PaymentsService’s capabilities therefore depend on Android or iOS features, which are subject to change beyond our control. When mobile operating system features change, the behavior of PaymentsService can change without notice.
- Calling `getSupportedPaymentMethods` or `collectPayment` requires passing in an options object.
- The options object has some required fields and missing those fields results in the Payments plugin not working properly. See the PaymentsService API for the required fields.
- Tap to Pay on Android devices must be on Android 13 or higher.
- The Android device’s KeyStore must support [hardware-backed key agreements](https://developer.android.com/reference/android/content/pm/PackageManager#FEATURE_HARDWARE_KEYSTORE).

  - This requirement depends on the hardware capabilities of the device. An Android device on Android 12 or lower, even if the device is upgraded to Android 13, might not meet the requirement. Most modern Android devices should already support this capability, but older or lower-end devices may not.
  - For example, devices like the Samsung Galaxy Tab Active4 Pro are no longer supported in Stripe SDK versions 5.0.0 and higher (according to official Stripe documentations).

- Developer Options must be disabled to start and complete a Tap to Pay transaction. If Developer Options are enabled, an error message is shown indicating they must be turned off.

  - If Developer Options are enabled, the user must quit the app, disable Developer Options, and then relaunch the app.
