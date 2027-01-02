---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91e802a784ad27877b0ad43cb0825029fd9877a9171dddd71c6dba5fe0697df1
title: IntegrationProviderDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-integrationproviderdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-integrationproviderdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fff61210f8e0578bdab7f1eac3284856e6c54d968a9641ec4c5c99c81ba7bef
products:
  - Salesforce Platform
---

# IntegrationProviderDef

Represents the definition that's applicable to an integration provider. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IntegrationProviderDef in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`CanUseInIntegrationOrch`|Use In Integration Orchestration|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`ExternalServiceOperationName`|External Service Operation Name|string| |255| | |
|`FileBasedApexClass`|File Based Apex Class|string| |100| | |
|`FileBasedExternalService`|File Based External Service|string| |255| | |
|`FileBasedInputDataProcessor`|File Based Input Data Processor|string| |255| | |
|`FileBasedOmniUiCard`|File Based Omni UI Card|string| |255| | |
|`FileBasedOutputDataProcessor`|File Based Output Data Processor|string| |255| | |
|`Id`|Integration Provider Definition ID|id| |18| | |
|`InputDataProcessorId`|Omni Integration Procedure Configuration ID|reference| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsManual`|Manual|boolean| | | | |
|`IsServiceTypeIntegration`|Service Type Integration|boolean| | | | |
|`JavaClassName`|Java Class Name|string| |255| | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`OmniUiCardConfigId`|Omni Ui Card Config ID|reference| |18| | |
|`OutputDataProcessorId`|Omni Integration Procedure Configuration ID|reference| |18| | |
|`StorePayload`|Store Payload|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

