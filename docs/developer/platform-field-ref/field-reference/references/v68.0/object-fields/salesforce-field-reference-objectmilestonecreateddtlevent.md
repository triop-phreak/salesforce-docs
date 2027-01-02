---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d227bc265cd676145a3c31509e7a9d428555ae04db5c03e5e2e0761c3994d608
title: ObjectMilestoneCreatedDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectmilestonecreateddtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectmilestonecreateddtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff4bb752dba65eade414c098f5328d8e62516f749a391cda83fa0bfd1f10badd
products:
  - Salesforce Platform
---

# ObjectMilestoneCreatedDtlEvent

Each row represents information that contains the object milestone created in object milestone created event object. This object is available in API version 68.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ObjectMilestoneCreatedDtlEvent in the *Energy and Utilities Cloud Developer Guide* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ObjectMilestoneId`|Object Milestone ID|reference| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |

