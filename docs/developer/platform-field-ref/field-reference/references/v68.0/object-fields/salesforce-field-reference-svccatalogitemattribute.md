---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c4422a3d8daaabb6a9c407d3c3790e463e3c8ff2df0f89ee95e099d12f81cf8
title: SvcCatalogItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-svccatalogitemattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-svccatalogitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d4003cceac7b6d66f0c227993802394afd293305803432950101fed3a19577e
products:
  - Salesforce Platform
---

# SvcCatalogItemAttribute

Represents pre-filled fulfillment flow inputs and user questions to ask to users in the context of a service catalog item version. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SvcCatalogItemAttribute in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeType`|Attribute Type|picklist| |255| | |
|`BaseObjectApiName`|Base Object API Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Data Type|picklist| |255| | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`Id`|Service Catalog Item Attribute ID|id| |18| | |
|`InputVariable`|Input Variable|string| |80| | |
|`InputVariableValue`|Input Variable Value|textarea| |32000| | |
|`IsAttrValueDerivAtRuntime`|Is Attribute Value Derived At Runtime|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRequired`|Required|boolean| | | | |
|`ItemVersionStatus`|Item Version Status|picklist| |255| | |
|`Label`|Label|string| |80| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentAttributeId`|Parent Attribute ID|reference| |18| | |
|`ReferenceObjectApiName`|Reference Object API Name|string| |255| | |
|`SortOrder`|Sort Order|int|9| | | |
|`StandardFieldApiName`|Standard Field API Name|string| |255| | |
|`SvcCatalogItemDefId`|Service Catalog Item Definition ID|reference| |18| | |
|`SvcCatalogItemGroupId`|Svc Catalog Item Group ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

