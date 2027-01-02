---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f9f79ae24a84b0d43c44e782e9a556eb4b2622ba3f781b8088f3c96e33aeef2
title: EventWhoRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-eventwhorelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-eventwhorelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be35dccea9c0513fa3c47b0d4d3accbad3c5cd9033acee279012fb28f03375f7
products:
  - Salesforce Platform
---

# EventWhoRelation

Represents the relationship between an event and a lead or contacts. This derived object is a filtered version of the EventRelation object; that is, IsParent is `true` and IsWhat is `false`. It doesn’t represent relationships to invitees or to accounts, opportunities, or other objects.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EventWhoRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_EventWhoRelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventId`|Event ID|reference| |18| | |
|`Id`|Event Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RelationId`|Relation ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|string| |50| | |

