---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fc5a8bad1e8cd5dec126bae90fca48ef25f6807695e6172e8756e5eb6b83297
title: Workload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-workload.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-workload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54cfe0d3e0d3083743c54240cdf4ea0eecc5790a60bc4c04ebcd3829b134934f
products:
  - Salesforce Platform
---

# Workload

Represents the time series for work item volume and average handle time from aggregation and forecasting processes. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Workload](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workload.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AhtOutlierSensitivity`|Aht Outlier Sensitivity|double| | |9|1|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EndDateTime`|Workload End Date Time|datetime| | | | |
|`FeatureType`|Feature Type|picklist| |255| | |
|`Id`|Workload ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOmni`|Is Omni|boolean| | | | |
|`IsOutlierDetectionEnabled`|Is Outlier Detection Enabled|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxPercentageOfAhtOutliers`|Max Percentage Of Aht Outliers|double| | |9|1|
|`MaxPercentageOfVolumeOutliers`|Max Percentage Of Volume Outliers|double| | |9|1|
|`Name`|Name|string| |200| | |
|`NumberOfAhtOutliers`|Number Aht Of Outliers|int|9| | | |
|`NumberOfVolumeOutliers`|Number Of Volume Outliers|int|9| | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`StartDateTime`|Workload Start Date Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeZone`|Time Zone|picklist| |255| | |
|`VolumeOutlierSensitivity`|Volume Outlier Sensitivity|double| | |9|1|
|`WorkloadSource`|Workload Source|picklist| |255| | |
|`WorkloadType`|Workload Type|picklist| |255| | |

## WorkloadShare

Sharing for Workload.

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

