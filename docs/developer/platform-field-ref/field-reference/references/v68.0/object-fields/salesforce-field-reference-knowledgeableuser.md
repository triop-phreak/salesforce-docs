---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1cd486426758594bc3d1ce3ede0e1a099530a9658b862cf94c11987b7932ebf
title: KnowledgeableUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-knowledgeableuser.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-knowledgeableuser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5da5c382cda4ae888dc047150d72ef99a39af675aba02df47d08fcfce38fbb9f
products:
  - Salesforce Platform
---

# KnowledgeableUser

Represents a user identified as knowledgeable about a specific topic, and ranks them relative to other knowledgeable users. This object is available in API version 31.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [KnowledgeableUser](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgeableuser.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|Knowledgeable User ID|id| |18| | |
|`NetworkId`|Network ID|reference| |18| | |
|`RawRank`|Rank|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TopicId`|Topic ID|reference| |18| | |
|`UserId`|User ID|reference| |18| | |

