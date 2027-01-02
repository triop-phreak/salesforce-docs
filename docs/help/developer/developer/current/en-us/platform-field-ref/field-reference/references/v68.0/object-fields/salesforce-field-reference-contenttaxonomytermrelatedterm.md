---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 354c1fa1a3c8a9eb79804f087c7ca7a764f435186fbc846b4b379b1395850ddc
title: ContentTaxonomyTermRelatedTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contenttaxonomytermrelatedterm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contenttaxonomytermrelatedterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16dc585b55cc2b93834746082f9c44272b4c72cf8737e389677039a8ccfa6ed1
products:
  - Salesforce Platform
---

# ContentTaxonomyTermRelatedTerm

Represents the relationship between two terms in a content taxonomy. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentTaxonomyTermRelatedTerm](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contenttaxonomytermrelatedterm.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentTaxonomyId`|Content Taxonomy ID|reference| |18| | |
|`ContentTaxonomyTermId`|Content Taxonomy Term ID|reference| |18| | |
|`ContentTaxonomyTrmRelaTypeId`|Content Taxonomy Term Relationship Type ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Content Taxonomy Term Related Term ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RelatedContentTaxonomyTermId`|Content Taxonomy Term ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

