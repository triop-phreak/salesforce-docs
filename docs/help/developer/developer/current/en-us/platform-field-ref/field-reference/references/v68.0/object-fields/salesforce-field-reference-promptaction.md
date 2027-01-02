---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4722ed865c5ef4828778e5b31b7e5ed498628a37dcd78458981d1ac0e86ee87
title: PromptAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-promptaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-promptaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99b7307767858f7eb44530aac1ab0b131a0fafc5d193e02050aac7ae111dfe70
products:
  - Salesforce Platform
---

# PromptAction

Represents how the user interacted with the in-app guidance prompt or walkthrough. Available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PromptAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promptaction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Prompt Action ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastDisplayDate`|Last Display Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastResult`|Last Result|picklist| |255| | |
|`LastResultDate`|Last Result Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PromptVersionId`|Prompt Version ID|reference| |18| | |
|`SnoozeUntil`|Snooze Until|datetime| | | | |
|`StepCount`|Step Count|int|9| | | |
|`StepNumber`|Step Number|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimesActionTaken`|Times Action Taken|int|9| | | |
|`TimesDismissed`|Times Dismissed|int|9| | | |
|`TimesDisplayed`|Times Displayed|int|9| | | |
|`TimesSnoozed`|Times Snoozed|int|9| | | |
|`UserId`|User ID|reference| |18| | |

## PromptActionShare

Represents a sharing entry on a prompt action record. Available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PromptActionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promptactionshare.htm) in the *Object Reference for the Salesforce Platform*.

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

