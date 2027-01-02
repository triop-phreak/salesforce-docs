---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c4910cb992b70485297d9d30dae66b55e309fd9f086b6d24c3df1ca7bf1e66c
title: Territory2ObjectExclusion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-territory2objectexclusion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-territory2objectexclusion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fcc41b43b0fd08f4e927dc6bd66f943d19e438d5ed5b2e23e54286540f43920
products:
  - Salesforce Platform
---

# Territory2ObjectExclusion

Represents the objects that aren’t included in territory assignment rule runs, even when they meet assignment rule criteria. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Territory2ObjectExclusion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2objectexclusion.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Territory Object Exclusion ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Note`|Note|string| |255| | |
|`ObjectId`|Object ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Territory2Id`|Territory ID|reference| |18| | |

