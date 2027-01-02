---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d44872780ae667fe18702a421150ea037ed2b592dd632fc2b1ef48d89366c30
title: ContentVersionRating
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentversionrating.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentversionrating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc629894973ef7d610d148621c49560f5844a6064118a28031676b298057cce6
products:
  - Salesforce Platform
---

# ContentVersionRating

Represents a rating on a version of a file. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentVersionRating](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversionrating.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentVersionId`|Version ID|reference| |18| | |
|`Id`|ContentVersionRating ID|id| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Rating`|Rating|int|9| | | |
|`UserComment`|User Comment|textarea| |1000| | |
|`UserId`|User ID|reference| |18| | |

