---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e25762fee90a0f6a4c63910fd8842fb2ea0c778f4b2bafd7a7769d43779b852c
title: AcceptedEventRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-acceptedeventrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-acceptedeventrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f766817cc0b76ebc6fff65ab916bc00e2975d44ab4e66b443d13846f4205d499
products:
  - Salesforce Platform
---

# AcceptedEventRelation

Represents event participants (invitees or attendees) with the status Accepted for a given event.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AcceptedEventRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_acceptedeventrelation.htm) in the *Object Reference for the Salesforce Platform*.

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

