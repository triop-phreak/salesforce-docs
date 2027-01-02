---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf578595445e8de2f3b3a53aabe383aec290be680154f72dd933a8dc2ebdf7e1
title: Marketing Cloud Personalization Android SDK Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.3.0/release-notes.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ad32237f1c3ca294b9adde87a566b044c18cf75ab3048ac39703d1482ba4b02
products:
  - Salesforce Personalization
---
# Marketing Cloud Personalization Android SDK Release Notes

## 1.3.0

_Released December 2018_

- New feature: mobile push notification campaigns, supporting [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)
- Automatically gather time zone, to support time zone specific scheduling of push notification campaigns
- Expanded app-defined [`ClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/clientconfiguration.md) provided on [`start`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#startclientconfiguration)
- Fixed [test URL confirmation toasts](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.md#test-urls-on-device) (Android window permissions had changed)
- Support accumulating time viewed via [`viewCategory`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewcategory) and [`viewTag`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewtag), as was already done for [`viewItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitem) and [`viewItemDetail`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitemdetail)
- Support optional different action name in view APIs, via
  - [`viewItem(Item, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitemitem-string)
  - [`viewItemDetail(Item, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewitemdetailitem-string)
  - [`viewCategory(Category, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewcategorycategory-string)
  - [`viewTag(Tag, String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/context.md#viewtagtag-string)

## 1.2.3

_Released June 2017_

- Fixed: After [`reset`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#reset), the SDK needs to once again automatically fetch the initial configuration from the server
- Documentation improvements

## 1.2.2

_Released December 2016_

- Released to [Maven Central](https://repo1.maven.org/maven2/com/evergage/android/evergage-android-sdk/)
- Updated the [Integration Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/integration.md)

## 1.2.1

_Released November 2016_

First GA public release

- Network: Queueing, connectivity monitoring
- Tracking: APIs, Screen/Activity context, lifecycle monitoring (Activities, "foreground", "background")
- Campaigns: Data, In-App Message, URL-handling for testing
- Auto-detects DEBUG/debuggable builds and adjusts default log level
