---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f8c3641788e898d02b105edfeab2e8834e0d72a27b8a8257cd72ed914d0fedf
title: AttribModelStageMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-attribmodelstagemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-attribmodelstagemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 037ad63ce3131d29d80f5d9068ffb704e7494922c38a3022c07c21feaccb897c
products:
  - Salesforce Platform
---

# AttribModelStageMetric

Represents the engagement signal metrics that you select when you configure a funnel stage for an attribution configuration. Available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AttribModelStageMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attribmodelstagemetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateFunction`|Engagement Signal Metric Aggregate Function|picklist| |255| | |
|`Alias`|Alias|string| |40| | |
|`AttribModelStageId`|Attribution Model Stage ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EngagementSignalMetricId`|Engagement Signal Metric ID|reference| |18| | |
|`Id`|Attribution Model Stage Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Attribution Model Stage Metric Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

