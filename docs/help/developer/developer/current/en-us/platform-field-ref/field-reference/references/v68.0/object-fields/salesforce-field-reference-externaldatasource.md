---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5179699051ab3392947fb4bb664cf8ee0be613a278435c39120da58578b4bd05
title: ExternalDataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-externaldatasource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-externaldatasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1b35c861a5edd7035262e39c043394ed9427029e9be65362ad4e0ba4acee31
products:
  - Salesforce Platform
---

# ExternalDataSource

Represents an external data source, which defines connection details for integration with data and content that are stored outside the Salesforce org. This object is available in API version 27.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ExternalDataSource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_externaldatasource.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthProviderId`|Authentication Provider ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomConfiguration`|Custom Configuration|textarea| |4000| | |
|`DeveloperName`|Name|string| |80| | |
|`Endpoint`|URL|textarea| |1000| | |
|`Id`|External Data Source ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsWritable`|Writable External Objects|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LargeIconId`|Static Resource ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|External Data Source|string| |80| | |
|`NamedCredentialId`|Named Credential ID|reference| |18| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PrincipalType`|Identity Type|picklist| |255| | |
|`Protocol`|Authentication Protocol|picklist| |255| | |
|`Repository`|Default External Repository|string| |255| | |
|`SmallIconId`|Static Resource ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Class ID|picklist| |255| | |

