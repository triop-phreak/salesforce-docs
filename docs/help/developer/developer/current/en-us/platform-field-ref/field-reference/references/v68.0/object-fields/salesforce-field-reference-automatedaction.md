---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 126a67de78d3b34acbb13836b9291422929c1c8cec49501bbc3ac9cad72333af
title: AutomatedAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-automatedaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-automatedaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2334dc327944d2c50d4aa3356c784d1a1e771b21a4e878b85ee2557641411b44
products:
  - Salesforce Platform
---

# AutomatedAction

Represents the configuration of an automated action, such as a workflow rule. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AutomatedAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_automatedaction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`ErrorDetail`|Error Detail|picklist| |255| | |
|`ErrorMessage`|Error Message|textarea| |4000| | |
|`EvalType`|Evaluation Type|picklist| |255| | |
|`ExecutionType`|Execution Type|picklist| |255| | |
|`ExtraFilterExpression`|Extra Filter Expression|string| |255| | |
|`ExtraFilterType`|Extra Filter Type|picklist| |255| | |
|`FilterExpression`|Filter Expression|string| |255| | |
|`FilterType`|Filter Type|picklist| |255| | |
|`Id`|Automated Action ID|id| |18| | |
|`InvocationName`|Invocation Name|string| |80| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceEntity`|Reference Entity|string| |40| | |
|`RuleType`|Rule Type|picklist| |255| | |
|`State`|State|picklist| |255| | |
|`SubscriptionState`|Subscription State|picklist| |255| | |
|`Summary`|Summary|string| |1333| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## AutomatedActionShare

Sharing for AutomatedAction.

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

