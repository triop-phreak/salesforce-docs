---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cdaff980ef2b21e56129bb49a636161f7ee81d86f797f9b9d32b0984f844fc0
title: DevopsTestProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstestprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstestprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69919903ab59e2c48b11b457b1d18726e52c2b44aee3612ac271381c679abc91
products:
  - Salesforce Platform
---

# DevopsTestProvider

Stores the configuration and metadata of both internal and external testing providers integrated with the DevOps framework. It serves as a central registry of supported test providers, maintaining provider-specific information such as implementation identifiers, language settings, URLs, and integration details required to connect and manage external testing systems within DevOps processes. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTestProvider](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstestprovider.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassIdentifier`|Apex Class Identifier|textarea| |5000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |5000| | |
|`DeveloperName`|Name|string| |80| | |
|`Icon`|Icon|textarea| |5000| | |
|`Id`|Test Provider ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LearnMoreUrl`|Learn More URL|url| |255| | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestProviderUrl`|Test Provider URL|url| |255| | |

