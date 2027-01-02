---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 754df25d9450f533e5f1dd49712007a2f87ecaeca9348060fa08884a48c10cc2
title: WebStoreUserCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-webstoreusercreatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-webstoreusercreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df75a5cf8123b91b375443a11759640a182b1296bf1afc77ee9f8ae6a1d3ad0d
products:
  - Salesforce Platform
---

# WebStoreUserCreatedEvent

Notifies subscribers of the creation of a new user for a WebStore. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see WebStoreUserCreatedEvent in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionSource`|Action Source|picklist| |255| | |
|`AddedById`|User ID|reference| |18| | |
|`AddedUserId`|User ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`UserLocale`|User Locale|string| |20| | |
|`WebStoreId`|Store ID|reference| |18| | |

