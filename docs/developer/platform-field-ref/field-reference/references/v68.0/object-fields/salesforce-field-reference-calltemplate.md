---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6baec0b0de019eb24f30d6bfd94f94d5421929208cc9f2f6e57f74fad430ac55
title: CallTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-calltemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-calltemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0063a51f671f6c06b552f93f1d3a1f963ec78f052b06d9d61e86eb22c8578af5
products:
  - Salesforce Platform
---

# CallTemplate

Represents a call script for users to read when making calls.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CallTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_calltemplate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`HtmlBody`|Body|textarea| |32000| | |
|`Id`|Call Script ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateType`|Type|picklist| |255| | |
|`TotalCalls`|Total Calls|int|9| | | |
|`TotalCallsCallBackLater`|All Calls Call Back Later Count|int|9| | | |
|`TotalCallsLeftVoicemail`|All Calls Left Voicemail Count|int|9| | | |
|`TotalCallsMeaningfulConnect`|All Calls Meaningful Connect Count|int|9| | | |
|`TotalCallsNotInterested`|All Calls Not Interested Count|int|9| | | |
|`TotalCallsUncategorized`|All Calls Uncategorized Count|int|9| | | |
|`TotalCallsUnqualified`|All Calls Unqualified Count|int|9| | | |

## CallTemplateShare

Sharing for CallTemplate.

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

