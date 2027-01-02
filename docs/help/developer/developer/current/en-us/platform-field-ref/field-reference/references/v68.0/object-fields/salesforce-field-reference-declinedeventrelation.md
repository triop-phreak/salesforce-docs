---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bab19207206bb2339776e3025f1a3ae69518e8a79f7a9f31f4ae345557d7069
title: DeclinedEventRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-declinedeventrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-declinedeventrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48ec3f8a146cb7132f319591a2b186ae3b883d87aace30fa418e42ce5382b134
products:
  - Salesforce Platform
---

# DeclinedEventRelation

Represents event participants (invitees or attendees) with the status Declined for a given event. This object is available in API versions 29.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DeclinedEventRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_declinedeventrelation.htm) in the *Object Reference for the Salesforce Platform*.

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

