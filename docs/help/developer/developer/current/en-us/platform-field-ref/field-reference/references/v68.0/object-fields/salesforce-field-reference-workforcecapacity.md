---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6101cad5eafff3b6c4507557286249c0d79bcce0e9a108e92d9e3b8920826cd
title: WorkforceCapacity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workforcecapacity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workforcecapacity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0f45ebe0633a1a9ef37a63d01737a93b173a0a736d1f2527e1a0b6efdd4d9d9
products:
  - Salesforce Platform
---

# WorkforceCapacity

Represents the time series for actual or forecasted workforce allocation. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WorkforceCapacity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workforcecapacity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EndDateTime`|Workload End Date Time|datetime| | | | |
|`FeatureType`|Feature Type|picklist| |255| | |
|`Id`|Workforce Capacity ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOmni`|Is Omni|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |200| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PlanType`|Plan Type|picklist| |255| | |
|`StartDateTime`|Workload Start Date Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeZone`|Time Zone|picklist| |255| | |
|`WorkloadId`|Workload ID|reference| |18| | |

## WorkforceCapacityShare

Sharing for WorkforceCapacity.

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

