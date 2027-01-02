---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d5f7973adb94700883364388e0276a946d8015964e1253d2c1c5da1572f3df5
title: DataAssessmentValueMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataassessmentvaluemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataassessmentvaluemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 979715a8a0759448723662f89aad14e773f7fa51d04686772f1a8760d7d5990f
products:
  - Salesforce Platform
---

# DataAssessmentValueMetric

Summarizes the number of fields matched for your account records with Data.com account records.This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DataAssessmentValueMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_dataassessmentvaluemetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataAssessmentFieldMetricId`|Data Assessment Field Metric ID|reference| |18| | |
|`FieldValue`|Field Value|string| |255| | |
|`Id`|Data Assessment Field Value Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Data Assessment Field Value Metric|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ValueCount`|Number of times this value appears in this field|int|9| | | |

