---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5376f22fc142ad16e91e4552c266f6f6ba3b1633c85ce9cf444afda07e8fe8c
title: FlowTestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowtestresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowtestresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a779d927d186664e2ae2c177e34791a50c85de0c84de44240ef5722b0d5a233
products:
  - Salesforce Platform
---

# FlowTestResult

Represents the results for a flow test associated with a flow version. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowTestResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowtestresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Error`|Error from Last Test Run|string| |1000| | |
|`FailedAssertions`|Failed Assertions from Last Test Run|string| |1000| | |
|`FlowDefinitionViewId`|Flow Definition View ID|string| |512| | |
|`FlowTestViewId`|Flow Test View ID|string| |512| | |
|`FlowVersionNumber`|Flow Version Number|int|9| | | |
|`FlowVersionViewId`|Flow Version View ID|string| |512| | |
|`Id`|Flow Test Result ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Result`|Result|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestEndDateTime`|Test End Date and Time|datetime| | | | |
|`TestStartDateTime`|Test Start Date and Time|datetime| | | | |

## FlowTestResultShare

Sharing for FlowTestResult.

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

