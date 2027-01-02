---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce2ba32b674662901df8b3aecf6300c56139a7de9348b8569c03888817e0baec
title: RegisteredExternalService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-registeredexternalservice.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-registeredexternalservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a02b08ae6f2928177e931b1ee93bf4ca27a2243fa35a6f9e14c98c39fdfe68e7
products:
  - Salesforce Platform
---

# RegisteredExternalService

Represents a registered external service used for checkout integrations by data integrators. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [RegisteredExternalService](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_registeredexternalservice.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConfigUrl`|Configure URL|url| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`DocumentationUrl`|Documentation URL|url| |1000| | |
|`ExtensionPointName`|Extension Point Name|picklist| |255| | |
|`ExternalServiceProviderId`|Class ID|reference| |18| | |
|`ExternalServiceProviderType`|External Service Provider Type|picklist| |255| | |
|`IconUri`|Icon Uri|url| |1000| | |
|`Id`|Registered External Service ID|id| |18| | |
|`IsApplication`|Is Application|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

