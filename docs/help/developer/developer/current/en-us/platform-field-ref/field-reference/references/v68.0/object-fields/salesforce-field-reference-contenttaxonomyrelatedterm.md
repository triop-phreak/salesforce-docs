---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31662f2376b64f7a12c6d895fb8ae7d4ddf7f3d2cde2b9761fd084de11e97962
title: ContentTaxonomyRelatedTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contenttaxonomyrelatedterm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contenttaxonomyrelatedterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dfec755dd38315186ed7e4ac10a0569dc0aa0b77573a67fb4bb1a6be25d3ef3
products:
  - Salesforce Platform
---

# ContentTaxonomyRelatedTerm

Represents the relationship between a term and the content taxonomy to which the term belongs. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentTaxonomyRelatedTerm](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contenttaxonomyrelatedterm.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentTaxonomyId`|Content Taxonomy ID|reference| |18| | |
|`ContentTaxonomyTermId`|Content Taxonomy Term ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Content Taxonomy Related Term ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

