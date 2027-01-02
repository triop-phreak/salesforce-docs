---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03b026f3720ef950ae6548e1702ba52dcc72949d3cd59de4c43882ebcc071d29
title: DevopsPipelineStageTrigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopspipelinestagetrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopspipelinestagetrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c5d1ab8a4cd24fe7a482a5093d3d4ce1f79ee890d5376e6bc7655c8538feee9
products:
  - Salesforce Platform
---

# DevopsPipelineStageTrigger

Defines trigger points within a DevOps pipeline stage where automated validations, test suite executions, and quality gate evaluations can be initiated. It tracks execution history, trigger type, associated records, and the number of linked test suites and quality gates, enabling organizations to enforce testing and quality controls at specific stages of the deployment lifecycle. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsPipelineStageTrigger](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopspipelinestagetrigger.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Pipeline Stage Trigger ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastExecutionStatus`|Last Execution Status|picklist| |255| | |
|`LastExecutionTime`|Last Execution Time|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`QualityGateCount`|Quality Gate Count|int|9| | | |
|`RelatedRecordId`|RelatedRecord ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestSuiteCount`|Test Suite Count|int|9| | | |
|`TriggerType`|Trigger Type|picklist| |255| | |

## DevopsPipelineStageTriggerShare

Sharing for DevopsPipelineStageTrigger.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

