---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99e115239a3b9ca7146d921338c6869bdaf0e3d6d35953de49b9fc6cfa8273bc
title: BatchCalcJobDefinitionView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-batchcalcjobdefinitionview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-batchcalcjobdefinitionview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36ab38bcf4179eed74dca230c7d5868bec081fd16881a8c55349702f84ee5085
products:
  - Salesforce Platform
---

# BatchCalcJobDefinitionView

Represents the details of a Data Processing Engine definition. The definition can also be a file-based definition that is available in your Salesforce org. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BatchCalcJobDefinitionView in the *Industries Shared Features Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CurrencyConversion`|Currency Conversion|picklist| |255| | |
|`DataSpaceApiName`|Data Space API Name|string| |255| | |
|`DefinitionRunMode`|Definition Run Mode|picklist| |255| | |
|`Description`|Description|string| |255| | |
|`DurableId`|Durable ID|string| |255| | |
|`ExecutionPlatformObjectType`|Execution Platform Object Type|picklist| |255| | |
|`ExecutionPlatformType`|Execution Platform Type|picklist| |255| | |
|`Id`|Batch Calculation Job Definition View ID|id| |18| | |
|`InstalledPackageName`|Package Name|string| |240| | |
|`IsActive`|Active|boolean| | | | |
|`IsTemplate`|Template|boolean| | | | |
|`LastModifiedBy`|Last Modified By|string| |255| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ManageableState`|Package State|picklist| |255| | |
|`MasterLabel`|Job Name|string| |255| | |
|`Name`|API Name|string| |255| | |
|`NamespacePrefix`|Namespace|string| |255| | |
|`ProcessType`|Process Type|picklist| |255| | |
|`TargetCurrencyIsoCode`|Target Currency Iso Code|picklist| |255| | |

