---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51846b75923808268867292268ae1e08f8f70da4a5b89513a289b56a03d73b1b
title: VendorCallCenterStatusMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-vendorcallcenterstatusmap.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-vendorcallcenterstatusmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 156fc842bac38c27c672ad81c1f2ff421eeed54ae6ad670508486e38b87405fc
products:
  - Salesforce Platform
---

# VendorCallCenterStatusMap

Stores a mapping between a call center vendor agent status and a Salesforce presence status for an associated call center. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VendorCallCenterStatusMap](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_vendorcallcenterstatusmap.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CallCenterId`|Call Center ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalStatus`|External Presence Status|string| |255| | |
|`Id`|Vendor Call Center Status Mapping ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ServicePresenceStatusId`|Service Presence Status ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

