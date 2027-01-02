---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab10ca408b53f4b7c7afba0ac945bc16b756e00c4484a723630ad21e93068edf
title: About SmartStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-about.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-about.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee6b15a7d838c25c4d06042c6181e2eda7b02610f7c122315aefe2fdb04027e1
products:
  - Mobile App
---
# About SmartStore

SmartStore provides the primary features of non-relational desktop databases—data segmentation, indexing, querying—along with caching for offline storage.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## What’s New in SmartStore

Smart SQL no longer requires index paths for all fields referenced in SELECT or WHERE clauses This improvement doesn’t extend to soups that use external storage.

## About Data Caching

To provide offline synchronization and conflict resolution services, SmartStore uses StoreCache, a Mobile SDK caching mechanism. We recommend that you use StoreCache to manage operations on Salesforce data.

**note:** Pure HTML5 apps store offline information in a browser cache. Browser caching isn’t part of Mobile SDK, and we don’t document it here. SmartStore uses storage functionality on the device. This strategy requires a native or hybrid development path.

## About the Sample Code

Objective-C code snippets in this chapter use Account and Opportunity objects, which are predefined in every Salesforce organization. Accounts and opportunities are linked through a master-detail relationship. An account can be the master for more than one opportunity.

**See Also**

- [Using StoreCache For Offline Caching](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-using-storecache.md)
- [Conflict Detection](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-conflict-detection.md)
- [Smart SQL Queries](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-smart-sql.md)
