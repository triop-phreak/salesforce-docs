---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7652cda71874d05e7c6a73b524301001234a50871a45bc0a830078f6aa4feb63
title: FlowRecordRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowrecordrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowrecordrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2619d9c2b1edbfe854f4f894744a21e59453f126f1c5fcbd3a6aa928ff0e631
products:
  - Salesforce Platform
---

# FlowRecordRelation

Represents a relationship between a record and a flow interview. When a flow interview is paused, Salesforce uses the $Flow.CurrentRecord global variable in the flow to associate the interview with a record. Available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowRecordRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowrecordrelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Flow Record Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParentId`|Flow Interview ID|reference| |18| | |
|`RelatedRecordId`|Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

