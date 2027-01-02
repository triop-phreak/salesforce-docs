---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25ddb6a8af6865d5d652861a814e8e30b3b7df16c030c6714cc5a39af703e100
title: ContentTaxonomyTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contenttaxonomyterm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contenttaxonomyterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d3677d61c9eaf37226915787d8322f6d46adff02cc633f8b80010b8e4407837
products:
  - Salesforce Platform
---

# ContentTaxonomyTerm

Represents a term in a content taxonomy. Terms describe what content is or how it's used, and they’re organized in parent-child relationships in the taxonomy hierarchy. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentTaxonomyTerm](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contenttaxonomyterm.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`ExternalId`|External ID|string| |255| | |
|`Id`|Content Taxonomy Term ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Content Taxonomy Term Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

