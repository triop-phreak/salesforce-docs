---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69144fd4cfaf28644e4d98955636ab214f0c1a3eaeae9b014faa141765e269ba
title: PrivacySessionRecordFailure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-privacysessionrecordfailure.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-privacysessionrecordfailure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 149c7bdacd2a207b0851a7fe16af41dcf9e3847a042c8cba2bc16287cba39d8b
products:
  - Salesforce Platform
---

# PrivacySessionRecordFailure

Represents error messages encountered during policy job executions in Privacy Center. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PrivacySessionRecordFailure](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_privacysessionrecordfailure.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ErrorMessage`|Error Message|textarea| |32000| | |
|`ErrorType`|Error Type|string| |128| | |
|`Id`|Privacy Session Record Failure ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrivacyObjectSessionId`|Privacy Object Session ID|reference| |18| | |
|`RecordIdNumber`|Record Id Number|string| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PrivacySessionRecordFailureShare

Sharing for PrivacySessionRecordFailure.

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

