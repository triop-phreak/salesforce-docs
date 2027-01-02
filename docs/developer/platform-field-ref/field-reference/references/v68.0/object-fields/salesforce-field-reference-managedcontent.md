---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e49ee19bab9f305e9c77021c61ba4a4181621e92ef76869ce763ca4764bdd35
title: ManagedContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-managedcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-managedcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f59be38778d25f5fb11d8869cea3b01056ca752b74bdcf89bad113ae16a69e0c
products:
  - Salesforce Platform
---

# ManagedContent

Represents managed content in a Salesforce CMS workspace for use in an Experience Cloud site or a channel. The ManagedContent object represents the complete instance of a managed content record. It provides a consistent identifier for the managed content so that variants of the content item can be created over time. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ManagedContent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_managedcontent.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApiName`|API Name|string| |80| | |
|`AuthoredManagedContentSpaceId`|Managed Content Space ID|reference| |18| | |
|`ContentKey`|Content Key|string| |80| | |
|`ContentTypeFullyQualifiedName`|Content Type Fully Qualified Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExternalId`|External Id|string| |255| | |
|`Id`|Managed Content ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PrimaryLanguage`|Primary Language|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

