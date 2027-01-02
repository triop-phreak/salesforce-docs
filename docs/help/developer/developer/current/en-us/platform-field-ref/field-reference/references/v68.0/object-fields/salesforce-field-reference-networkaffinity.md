---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35816e6c0fc7d2e1b486a7fcd0d7d17b0bb1c201dc88d689798c818df425969f
title: NetworkAffinity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkaffinity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkaffinity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3353cadb9bf69b3f22f94a4c4509aa92c4f9571c8042d02b142aae1a65605bf7
products:
  - Salesforce Platform
---

# NetworkAffinity

Represents a junction object that associates a user profile with a Network object, that is, with an Experience Cloud site. Use NetworkAffinity to assign a default Experience Cloud site to a user profile. This object is available in API version 41.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkAffinity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkaffinity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Default Community ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

