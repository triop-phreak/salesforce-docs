---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0703f9a3767b7ef6c6c6ce728010177c686c5f2f73ca5b8b261d2b0670ce82af
title: SvcCatalogItemDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-svccatalogitemdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-svccatalogitemdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4ab9ca3ff7c9b97aaffa53a08f78d9ebde8b530b989d64584c9a1c9fc2e5902
products:
  - Salesforce Platform
---

# SvcCatalogItemDef

Represents a service catalog item that can be requested by a service catalog user. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SvcCatalogItemDef](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogitemdef.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Service Catalog Item Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ShortDescription`|Short Description|string| |255| | |
|`ShouldHideEmptyAttributes`|Should Hide Empty Attributes|boolean| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |

