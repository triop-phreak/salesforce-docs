---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca44cbeda06e465048b452688a56c165af47b94ed47cc9d78add6cdf83dca86a
title: OmniSupervisorConfigAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnisupervisorconfigaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnisupervisorconfigaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b2fb0adaae932910bca96cb30aba5b0b8a84d6d9adb912e62df6c42f617479b
products:
  - Salesforce Platform
---

# OmniSupervisorConfigAction

Represents the actions available to the supervisors of a Command Center for Service configuration. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OmniSupervisorConfigAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_omnisupervisorconfigaction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayOrder`|Display Order|int|9| | | |
|`Id`|Omni Supervisor Configuration Action ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OmniSupervisorActionType`|Omni Supervisor Action Type|picklist| |255| | |
|`OmniSupervisorConfigId`|Omni Supervisor Configuration ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

