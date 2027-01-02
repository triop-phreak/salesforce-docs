---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1203881951a62b8868e3095f466706e91af6c5bf3d5bf9b0418b9444115aa21
title: ProcessException
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processexception.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processexception.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2878722cc908f3e586a568734e0e64713b444bccc2cdd52cb71f1bfa8a5b3e9
products:
  - Salesforce Platform
---

# ProcessException

Represents a business exception, such as a processing failure on an order summary. A separate process is required to resolve the failure that caused the process exception before processing can continue. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessException](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processexception.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetId`|Asset ID|reference| |18| | |
|`AttachedToId`|Attached To ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |2000| | |
|`ExternalReference`|External Reference|string| |255| | |
|`FlowOrchInstRelaObjId`|Flow Orchestration Instance Related Obj ID|reference| |18| | |
|`GroupById`|Group By ID|reference| |18| | |
|`Id`|Process Exception ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Message`|Message|string| |255| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|picklist| |40| | |
|`ProcessExceptionNumber`|Process Exception Number|string| |255| | |
|`Severity`|Severity|picklist| |40| | |
|`SeverityCategory`|Severity Category|picklist| |255| | |
|`Status`|Status|picklist| |40| | |
|`StatusCategory`|Status Category|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProcessExceptionShare

Sharing for ProcessException.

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

