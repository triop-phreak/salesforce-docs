---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d5763e65ff371927221254ae4a1bf81c647523285cafb7e3947a25d0b20bf85
title: Using Push Notifications in iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/push-using-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/push-using-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e74c54544014397da179d5796db6f7ca7af554834eb806f4f8907faa4af49770
products:
  - Mobile App
---
# Using Push Notifications in iOS

When developing an iOS app that supports push notifications, remember these key points:

- You must be a member of the iOS Developer Program.
- You can test Apple push services only on an iOS physical device. Push notifications don’t work in the iOS simulator.
- There are no guarantees that all push notifications will reach the target device, even if the notification is accepted by Apple.
- Apple Push Notification Services setup requires the use of the OpenSSL command line utility provided in Mac OS X.

Before you can complete registration on the Salesforce side, you need to register with Apple Push Notification Services. The following instructions provide a general outline for what’s required. See [http://www.raywenderlich.com/32960/](http://www.raywenderlich.com/32960/) for complete instructions.

## Configuration for Apple Push Notification Services

Registering with Apple Push Notification Services (APNS) requires the following items.

- Certificate Signing Request (CSR) File

  - : Generate this request using the Keychain Access feature in Mac OS X. You’ll also use OpenSSL to export the CSR private key to a file for later use.

- App ID from iOS Developer Program

  - : In the iOS Developer Member Center, create an ID for your app, then use the CSR file to generate a certificate. Next, use OpenSSL to combine this certificate with the private key file to create a `.p12` file. You’ll need this file later to configure your external client app or connected app.

- iOS Provisioning Profile

  - : From the iOS Developer Member Center, create a new provisioning profile using your iOS app ID and developer certificate. You then select the devices to include in the profile and download to create the provisioning profile. You can then add the profile to Xcode. Install the profile on your test device using Xcode's Organizer.

When you’ve completed the configuration, sign and build your app in Xcode. Check the build logs to verify that the app is using the correct provisioning profile. To view the content of your provisioning profile, run the following command at the Terminal window: `security cms -D -i <your profile>.mobileprovision`
