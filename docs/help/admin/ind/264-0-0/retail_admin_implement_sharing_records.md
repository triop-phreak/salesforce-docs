---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 651af62289723d6bc8e4bd39dadf0d0285abc77870ee26431415cba7df919f4c
title: Implement Record Sharing for Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_implement_sharing_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_implement_sharing_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e090a20894d9d163351cc8a724d5d76322a52611b8d0facc63e02f18b9dd4b6e
description: Implement sharing of your private Consumer Goods Cloud object records by using the Salesforce platform sharing mechanisms based on your business process.
products:
  - Consumer Goods
release: "264"
---
# Implement Record Sharing for Retail Execution (Enhanced Model)

Implement sharing of your private Consumer Goods Cloud object records by using the Salesforce platform sharing mechanisms based on your business process.

The Share Visit setting in Consumer Goods Cloud is scheduled for retirement in Spring ’25. Starting Spring ‘25, visit access will be available only to the owner of the visit. To prevent loss of visit access and its related records, implement platform based sharing of visit records before Spring ‘25.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note  If you don’t want to set Public Read/Write as the org-wide default setting for any entity, you can use the platform’s sharing capabilities such as sharing rules and role-based hierarchy or change the ownership of the visit record to the appropriate user.

#### See Also

- [Apex Developer Guide - Understanding Sharing](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_understanding.htm)
- [Release Note: Share Visit is Retiring](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_visitshare_deprecation.htm&release=250&type=5&language=en_US)