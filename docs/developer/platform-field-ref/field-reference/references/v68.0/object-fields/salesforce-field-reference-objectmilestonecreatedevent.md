---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82fba0287f5d14f40ebcc619fa2c53299d68dd6c5868d0a62bd5361f67496cb8
title: ObjectMilestoneCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectmilestonecreatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectmilestonecreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a91550522516ee866d4e02ed428583de2f3606ccd499509b74ccf847b60d3920
products:
  - Salesforce Platform
---

# ObjectMilestoneCreatedEvent

Each row represents information that contains collection of object milestone created details event records for object milestone. Use this event to iterate the list to react per milestone for subscribers. This object is available in API version 68.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ObjectMilestoneCreatedEvent in the *Energy and Utilities Cloud Developer Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`MilestoneParentId`|Individual Application ID|reference| |18| | |
|`ObjectMilestoneDetails`|Object Milestone Created Detail Event ID|complexvalue| | | | |
|`ReplayId`|Replay ID|string| |1000| | |
|`SlaProcessId`|Entitlement Process ID|reference| |18| | |

