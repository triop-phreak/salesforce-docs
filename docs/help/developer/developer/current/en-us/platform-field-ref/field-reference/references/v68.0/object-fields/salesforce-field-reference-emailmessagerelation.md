---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a35ab481020d4660e52c0c8776a8977579018612cae779ed9808dfa83eb39654
title: EmailMessageRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailmessagerelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailmessagerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcafb3d23bcecf2b790ddb791baa5e4babdec5a3ec2b55908e37441ebc5147a0
products:
  - Salesforce Platform
---

# EmailMessageRelation

Represents the relationship between an email and contacts, leads, and users. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailMessageRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailmessagerelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeliveryResponse`|Delivery Response|picklist| |40| | |
|`EmailMessageId`|Email Message ID|reference| |18| | |
|`Id`|Email Message Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`RelationAddress`|Relation Address|string| |255| | |
|`RelationId`|Relation ID|reference| |18| | |
|`RelationObjectType`|Relation Object Type|string| |50| | |
|`RelationType`|Relation Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

