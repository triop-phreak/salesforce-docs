---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1222414278db1582a5d640af349908dda33a719208cdae0f0698bdbb92fbbcc1
title: ExternalEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-externalevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-externalevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22cfd415fb0e3f128c0835cee5c8a1f613fb03930e36b4973d64521f50bfdbea
products:
  - Salesforce Platform
---

# ExternalEvent

Holds native iOS or Android calendar event details for the Salesforce Today feature in the Salesforce mobile app. This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ExternalEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_externalevent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExternalId`|External Id|string| |255| | |
|`Id`|External Event ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Location`|Location|string| |255| | |
|`Name`|Name|string| |255| | |
|`Notes`|Notes|textarea| |32000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Time`|Time|string| |255| | |
|`Title`|Title|string| |255| | |

