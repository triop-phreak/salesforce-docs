---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4ad4249c06faf8b0f36624d196e9acdb9e9be778b30bd04c43468a5e363d269
title: ESignatureConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-esignatureconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-esignatureconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcfe4ed580477e294dd5e90509fd52f3d50772bbf2cf7c5d8281ff7ca6ebf12f
products:
  - Salesforce Platform
---

# ESignatureConfig

The settings for integrating with external eSignature providers. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ESignatureConfig in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConfigType`|Config Type|picklist| |255| | |
|`ConfigValue`|Config Value|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`GroupType`|Config Group|picklist| |255| | |
|`Id`|Electronic Signature Config ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Vendor`|Vendor|picklist| |255| | |

