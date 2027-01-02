---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 729b5999f8eebc73efa0dd1f2ae53bb8f2271aa987b04f8f24baacfcc79a58cc
title: EngagementSignalMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-engagementsignalmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-engagementsignalmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 307150263376572fd6ef3a436be3b7c20de913c3f55e514a3e5d0a56ab05cf39
products:
  - Salesforce Platform
---

# EngagementSignalMetric

Represents a measurable quantity that’s derived from an engagement signal, such as the sum of revenue or a count of clicks. Use this object to track user engagement for A/B tests, machine learning model training, and attribution configurations. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EngagementSignalMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_engagementsignalmetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateFunction`|Aggregate Function|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EngagementSignalId`|Engagement Signal ID|reference| |18| | |
|`Id`|Engagement Signal Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRemote`|Engagement Signal Metric Is Remote|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Engagement Signal Metric Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

