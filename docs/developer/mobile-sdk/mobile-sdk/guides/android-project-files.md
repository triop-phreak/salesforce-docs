---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 641eb6e96db4443f56693d98a5864987ed618963516ec9f92a90582ab27dac75
title: Android Project Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-project-files.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-project-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8453fceac4796bc8480ecc305e560aee8c544529c86b751250b8b22f94bc04fa
products:
  - Mobile App
---
# Android Project Files

When you browse a native app in the Project window of Android Studio, you can find these library projects:

- `libs/SalesforceAnalytics`—Analytics project. Reports non-sensitive data on Mobile SDK app usage to Salesforce.
- `libs/SalesforceSDK`—Salesforce Mobile SDK project. Provides support for OAuth2 and REST API calls
- `libs/SmartStore`—SmartStore project. Provides an offline storage solution
- `libs/MobileSync`—Mobile Sync project. Implements offline data synchronization tools

Mobile SDK libraries reference each other in a dependency hierarchy, as shown in the following diagram.

![Mobile SDK for Android library dependency chain](https://developer.salesforce.com/docs/media/AndroidDependencies.png)
