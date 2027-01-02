---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e713e8760b662591afdb47df53a32520c97e6c8c4807be4ad2c0d6eda6a0da1
title: EngagementSignalCmpndMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-engagementsignalcmpndmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-engagementsignalcmpndmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d9e2538c5e9a2384dc6a7149388fde503f051b089eefd70c1c3b8d243802c31
products:
  - Salesforce Platform
---

# EngagementSignalCmpndMetric

Represents a rate metric that measures the ratio between two engagement signal metrics, such as product orders and product views to calculate a conversion rate, or email clicks and email opens to determine a click-through rate. Use this object to create complex measurements for A/B testing and web experimentation. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EngagementSignalCmpndMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_engagementsignalcmpndmetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompoundMetricFormula`|CompoundMetricFormula|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DenomEngmtSignalMetricId`|Engagement Signal Metric ID|reference| |18| | |
|`Id`|Engagement Signal Compound Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRemote`|Engagement Signal Compound Metric Is Remote|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Engagement Signal Compound Metric Name|string| |255| | |
|`NumerEngmtSignalMetricId`|Engagement Signal Metric ID|reference| |18| | |
|`Operator`|Operator|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## EngagementSignalCmpndMetricShare

Sharing for EngagementSignalCmpndMetric.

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

