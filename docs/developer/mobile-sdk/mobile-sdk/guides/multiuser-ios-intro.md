---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe2baf7367aef3beea2e5520387b7346f9dfbcb5abfadb65c471e48d03b934e0
title: iOS Native APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/multiuser-ios-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/multiuser-ios-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e324b9c057f9b69faeb140d900446e52b5b3cbcc1f5bbc8e4c66ab070fd08d2
products:
  - Mobile App
---
# iOS Native APIs

Native classes in Mobile SDK for iOS do most of the work for multi-user support. Your app makes a few simple calls and handles any data cached in memory. You also have the option of customizing the user switching activity.

To support user switching, Mobile SDK for iOS defines native classes in the `Security` folder of the `SalesforceSDKCore` library. Classes include:

- `SFUserAccount`
- `SFUserAccountManager`

The pages in this section briefly describe these classes. For full API reference documentation, see [SalesforceSDKCore Reference](https://forcedotcom.github.io/SalesforceMobileSDK-iOS/Documentation/SalesforceSDKCore/html/index.html).


