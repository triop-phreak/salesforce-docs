---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 894888f5243baf17277781761695d479ce253a70c88fbaa1e6877bcf8904226a
title: PendingServiceRoutingInteractionInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pendingserviceroutinginteractioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pendingserviceroutinginteractioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 698ea08acad6a93481fbb85b3585b36cb3329f29377b98ac65ec5f60ad2ed1a6
products:
  - Salesforce Platform
---

# PendingServiceRoutingInteractionInfo

Represents PendingServiceRouting interaction information that’s used when work is routed to an agent. For a screen pop, it specifies which records to open when work is routed to an agent from a specific channel. PendingServiceRoutingInteractionInfo is read-only. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PendingServiceRoutingInteractionInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pendingserviceroutinginteractioninfo.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Pending Service Routing Interaction Information ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFocused`|Is Focused|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PendingServiceRoutingId`|Pending Service Routing ID|reference| |18| | |
|`PrimaryRecordId`|Primary Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetFlowName`|Target Flow Name|string| |255| | |
|`TargetObjectId`|Target Object ID|reference| |18| | |

