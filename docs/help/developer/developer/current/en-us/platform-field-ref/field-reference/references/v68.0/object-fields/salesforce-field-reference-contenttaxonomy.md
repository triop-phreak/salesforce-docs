---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d19f65a43259f91b9f696a3c293c46a48879e7d03273558e874ec11095f477da
title: ContentTaxonomy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contenttaxonomy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contenttaxonomy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6660afec0a006c66ecb2775bd84fc5b3897f46a63c305dbb8d6cf943117f63e
products:
  - Salesforce Platform
---

# ContentTaxonomy

Represents a content taxonomy, which is used to classify and organize Salesforce CMS content. To create a hierarchy of terms in a content taxonomy, use this object in addition to the ContentTaxonomyTerm, ContentTaxonomyRelatedTerm, and ContentTaxonomyTermRelatedTerm objects. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentTaxonomy](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contenttaxonomy.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`Id`|Content Taxonomy ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Content Taxonomy Language|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Content Taxonomy Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

