---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9298cdc0490009c8ad4aaf1b8e19344deed20a1e9cbac04cf2ce82cc99239063
title: LiveChatSensitiveDataRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechatsensitivedatarule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechatsensitivedatarule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f80df6a00822fa362f5ea19b2c7bb8e9c2b755a34370adc8bce1d15517fef1d
products:
  - Salesforce Platform
---

# LiveChatSensitiveDataRule

Represents a rule for masking or deleting data of a specified pattern. Written as a regular expression (regex). This object is available in API version 35.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatSensitiveDataRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechatsensitivedatarule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionType`|Action|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`EnforceOn`|Enforce|int|9| | | |
|`Id`|Sensitive Data Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnabled`|Active|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Sensitive Data Rule Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`Pattern`|Patterns|textarea| |1000| | |
|`Priority`|Priority|int|9| | | |
|`ProcessingType`|Rule Application|picklist| |255| | |
|`Replacement`|Replacement Text|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Version`|Version|picklist| |255| | |

