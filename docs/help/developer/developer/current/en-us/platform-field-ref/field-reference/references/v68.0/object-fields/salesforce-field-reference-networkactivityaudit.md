---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 814e0304970063b0c3308ab4d3957e89ab6a0b65051dcba8599083d33dea3e4e
title: NetworkActivityAudit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkactivityaudit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkactivityaudit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b93700bd800a4df7f7ebd9bba1ca006d8f90f4d758ddef4fc4405727dea16d29
products:
  - Salesforce Platform
---

# NetworkActivityAudit

Represents an audit trail of moderation actions in Experience Cloud sites. This object is available in API version 30.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkActivityAudit](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkactivityaudit.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Action|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |250| | |
|`EntityCreatedById`|User ID|reference| |18| | |
|`EntityId`|Entity ID|reference| |18| | |
|`EntityType`|Audited Object Type|picklist| |255| | |
|`Id`|Network Activity Audit Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetworkId`|Network ID|reference| |18| | |
|`ParentEntityId`|Parent Entity ID|reference| |18| | |
|`ParentEntityType`|Parent Type of Audited Object|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

