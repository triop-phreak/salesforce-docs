---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc96a473f39cfd252621c126384741e3a5f4049be78a85150928af1b9ba5d28e
title: ReputationPointsRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-reputationpointsrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-reputationpointsrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de5aae362c6f4deded2198c37c43e21259fcca8765d7178203e7c3dec27e660b
products:
  - Salesforce Platform
---

# ReputationPointsRule

Represents the reputation point rules for an Experience Cloud site. Each rule specifies an action that members can earn points from and the points associated with those actions in a particular site. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ReputationPointsRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_reputationpointsrule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Reputation Points Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`Points`|Points|int|6| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Event Type|picklist| |255| | |

