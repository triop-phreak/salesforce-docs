---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30540d7abeb198d139a5a75a1b2c7e797abad4fe0c4a01acdb64af122a0dd992
title: UndecidedEventRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-undecidedeventrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-undecidedeventrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99f1d4f7bad48e45e32b970926d5a8b123903fbd91e39fd288cfe133f9787111
products:
  - Salesforce Platform
---

# UndecidedEventRelation

Represents event participants (invitees or attendees) with the status Not Responded for a given event. This object is available in API versions 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UndecidedEventRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_undecidedeventrelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventId`|Event ID|reference| |18| | |
|`Id`|Event Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RelationId`|Relation ID|reference| |18| | |
|`RespondedDate`|Response Date|datetime| | | | |
|`Response`|Response|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|string| |50| | |

