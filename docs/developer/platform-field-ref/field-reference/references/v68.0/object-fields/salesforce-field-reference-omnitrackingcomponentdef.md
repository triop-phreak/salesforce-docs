---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ca345c86046189dd732a98d4b5e659424cd69c0b2ea96c35ef7fe1486e20099
title: OmniTrackingComponentDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-omnitrackingcomponentdef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-omnitrackingcomponentdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c821897815e2c479627d310171d176804e94f774d127ac0c9d7e0d987d52bead
products:
  - Salesforce Platform
---

# OmniTrackingComponentDef

Represents a FlexCard or OmniScript that is a member of an OmniTrackingGroup, which tracks user interactions in OmniAnalytics. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OmniTrackingComponentDef in the *Omnistudio Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ComponentType`|Component Type|picklist| |255| | |
|`ComponentVersion`|Component Version|double| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Omni Tracking Component Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastRunDate`|Last run date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MqJob`|Mq job ID|string| |40| | |
|`MqJobStatus`|Mq job status|string| |11| | |
|`OmniTrackingComponentDefKey`|Omni Tracking Component Definition Key|string| |40| | |
|`OmniTrackingGroupId`|Omni Tracking Group ID|reference| |18| | |
|`PayloadOutput`|Payload output|textarea| |131072| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

