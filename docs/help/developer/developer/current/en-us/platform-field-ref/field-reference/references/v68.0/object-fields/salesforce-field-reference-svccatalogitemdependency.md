---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 609b8443bb64af8a09c88871e0005082ead12ec423d0fbc744e1f517fe64d1e2
title: SvcCatalogItemDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-svccatalogitemdependency.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-svccatalogitemdependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f735b8265a7a4ce6b03726b943316f6f32e511003c4ef37107c9f0ca72ccb59d
products:
  - Salesforce Platform
---

# SvcCatalogItemDependency

Represents a collection of records that indicate the dependencies of a service process. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SvcCatalogItemDependency in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DependencyReferenceId`|DependencyReference ID|reference| |18| | |
|`Id`|Service Catalog Item Dependency Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ProcessStepName`|Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

