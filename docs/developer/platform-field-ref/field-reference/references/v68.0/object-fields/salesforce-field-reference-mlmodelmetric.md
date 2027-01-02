---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad3e7b35f53b39d5a22e6703fbeec8104e8c8dba1ac28ace92b76431417ed901
title: MLModelMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mlmodelmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mlmodelmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe864b876df5b69952ac0857edc1739872c2d914dc7d46873bf49b77d486f25d
products:
  - Salesforce Platform
---

# MLModelMetric

Represents a metric or statistic about the related model, such as accuracy, precision, or RSquared. Use a model’s metrics to learn about its performance and to compare it with other models. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MLModelMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mlmodelmetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BasicMetricValue`|Basic Metric Value|double| | |24|8|
|`ComplexMetricValue`|Complex Metric Value|textarea| |131072| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataSetType`|Dataset Type|picklist| |255| | |
|`EndTime`|End Time|datetime| | | | |
|`GraphType`|Graph Type|picklist| |255| | |
|`Id`|ML Model Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MetricType`|Metric Type|picklist| |255| | |
|`ModelId`|ML Model ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`RowCount`|Row Count|int|9| | | |
|`Span`|Metric Span|picklist| |255| | |
|`StartTime`|Start Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

