---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fde1cf66d89391a6bfc5071286c42c8c40611d700ebe9fdeb0f974eea417648
title: ExpsSetObjectAliasFieldVw
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-expssetobjectaliasfieldvw.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-expssetobjectaliasfieldvw.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75f3737d5d9c409afe23019294658e1100ab6bcce6d13eada961f135abd98ff7
products:
  - Salesforce Platform
---

# ExpsSetObjectAliasFieldVw

Represents the virtual object that provides a consolidated view of source object and its alias, and the source object fields and their aliases that are used in an expression set. This object is used to check the permission level required to access the underlying object fields associated with their field aliases. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ExpsSetObjectAliasFieldVw in the *Expression Set Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`DurableId`|External Id|string| |255| | |
|`ExpsSetDefVerVarField`|Expression Set Definition Version Variable Field|string| |18| | |
|`FieldAlias`|Field Alias|string| |255| | |
|`Id`|Expression Set Object Alias Field View Id|id| |18| | |
|`InstalledPackageName`|Installed Package Name|string| |240| | |
|`LastModifiedBy`|Last Modified By|string| |255| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ManageableState`|Manageable State|picklist| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |255| | |
|`ObjectAlias`|Object Alias|string| |255| | |
|`ObjectApiName`|Object API Name|string| |80| | |
|`SourceFieldDataType`|Source Field Data Type|picklist| |255| | |
|`SourceFieldDecimalScale`|Source Field Decimal Scale|int|9| | | |
|`SourceFieldName`|Source Field Name|string| |255| | |
|`UsageType`|Usage Type|picklist| |255| | |

