---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c31b00fd4f0f3f0c3425b5a277b1b5a0fe9622b2f348fd247a9556c0783b90cb
title: Enable App Permissions for Device Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2db37a912b69360cd27ee7c2599e59ff2a24fcf8327f81e31aeac59fae26af2d
description: Configure the permissions that your app needs in your Mobile Publisher project in Setup.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable App Permissions for Device Capabilities

Configure the permissions that your app needs in your Mobile Publisher project in Setup.

Depending on the feature, enabling an app permission doesn’t work unless you developed and added a feature to your Experience Cloud site that uses the device capability. For example, if you enable the Contacts app permission without implementing the ContactsService Lightning web component into your mobile app, your user doesn’t receive your customized permissions prompt in the app and your app can’t access their contacts.

When you enable an app permission, a prompt asks for the user’s permission to allow or deny access to a certain device capability. Android and iOS support different types of app permissions.

Android

![Android app permissions in Mobile Publisher Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_user_perms_android.png)

iOS

![iOS app permissions in Mobile Publisher Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_user_perms.png)

1. Toggle the button for the app permission that you want to enable.
2. Click **Edit Permission Description**.
3. Write a permission description that explains to your users why your app needs access to the device capability and how your app uses their data. Your description can be up to 1,000 characters in length.
    
    For Android apps, make sure that your permission description follows all of [Google Play’s prominent disclosure and consent requirements](https://support.google.com/googleplay/android-developer/answer/10144311?sjid=4461315687489780748-NA#personal-sensitive) in their User Data policy. Review Google Play’s example format for prominent disclosure. For example, “Capricorn Cafe collects your device’s location data to enable notifications when you’re near one of our cafes.”
4. Optionally, you can add the permission description in multiple languages by selecting **Add/Remove Supported Language(s)**.
    
    If you don’t provide the description for a language used by your app, Mobile Publisher uses the English description for that language.
5. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important For Android apps, make sure that the app permissions enabled in your Mobile Publisher project in Setup match your answers to the Google Play data safety questions and the permissions listed in your privacy policy. For more information, see the [Data safety section and Privacy Policy](https://support.google.com/googleplay/android-developer/answer/10144311#safetysection) requirements described in Google Play’s User Data policy.

#### See Also

- [_Salesforce Help_: Develop and Implement Mobile Device Features Into Your Mobile Apps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_native.htm&type=5&language=en_US)
- [_Salesforce Help_: Scan Barcodes with a Mobile Device Camera](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_barcode.htm&type=5&language=en_US)
- [_Salesforce Help_: Implement and Use Location-Based Features](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_location.htm&type=5&language=en_US)
- [_Salesforce Help_: Implement a Contact Import Feature](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_contacts.htm&type=5&language=en_US)
- [_Salesforce Help_: Access the Mobile Device Calendar](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_calendar.htm&type=5&language=en_US)