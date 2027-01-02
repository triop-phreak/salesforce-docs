---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 403a245707458f4af4bc589514e5ec1e62ee4312e8daa3ea9a90e2c9b4184a00
title: PromptError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-prompterror.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-prompterror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e41bc3c35cb2e35d609c851367474cc77b4adb0ec314b19dc864e730c0429017
products:
  - Salesforce Platform
---

# PromptError

Represents the error or warning associated with the PromptAction. Available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PromptError](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_prompterror.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Prompt Error ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsError`|Is Error|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PromptActionId`|Prompt Action ID|reference| |18| | |
|`StepNumber`|Error Step Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Error Type|picklist| |255| | |

## PromptErrorShare

Sharing for PromptError.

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

