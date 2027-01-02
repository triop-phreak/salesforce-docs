---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1643b698db55873149eec661966210047c3d3db74a5e00c654408af850abba4
title: Using External Storage for Large Soup Elements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-external-storage.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-external-storage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3251baf1d746ce6f0ceff7083f8ba6b91fb8ccd4466aaffb99fc42e08dd59c3d
products:
  - Mobile App
---
# Using External Storage for Large Soup Elements

Some years ago, Mobile SDK implemented external storage to address limitations with storing large JSON strings in the database—for example, a 1-MB cursor window limitation on Android. These limitations no longer exist. Furthermore, recent performance analysis shows that external storage is now _slower_ than internal storage.

Mobile SDK no longer recommends using external storage with SmartStore soups. The external storage feature has been removed in Mobile SDK 11.0.


