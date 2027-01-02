---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8259f5bcaab3dc07054856357c68670d01bd1c9db9f390b175688dfbe88a54d
title: FlowInterviewLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowinterviewlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowinterviewlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cb6ce319e59630f5d275d8941a000d5e80efdd91abf79df161581d7d0a501bb
products:
  - Salesforce Platform
---

# FlowInterviewLog

Represents the logs of a screen flow interview. An interview is an instance of a running or previously run flow.This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowInterviewLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowinterviewlog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FlowDeveloperName`|Flow API Name|string| |255| | |
|`FlowInterviewGuid`|Flow Interview GUID|string| |255| | |
|`FlowLabel`|Flow Label|string| |255| | |
|`FlowNamespace`|Flow Namespace|string| |15| | |
|`FlowVersionNumber`|Flow Version Number|int|9| | | |
|`Id`|Flow Interview Log ID|id| |18| | |
|`InterviewDurationInMinutes`|Interview Duration In Minutes|double| | |18|2|
|`InterviewEndTimestamp`|Interview End Timestamp|datetime| | | | |
|`InterviewStartTimestamp`|Interview Start Timestamp|datetime| | | | |
|`InterviewStatus`|Interview Status|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FlowInterviewLogShare

Sharing for FlowInterviewLog.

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

