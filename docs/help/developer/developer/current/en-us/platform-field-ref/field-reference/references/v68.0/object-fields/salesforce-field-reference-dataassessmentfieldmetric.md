---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d439e2e552893f4a049afc0989e89f5e0487b1889d15387c496d7081ed9894b
title: DataAssessmentFieldMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataassessmentfieldmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataassessmentfieldmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4cf3d84f99ff11adaed2975184cc8768fb409aebacc2ea410d38fe65091ccb9
products:
  - Salesforce Platform
---

# DataAssessmentFieldMetric

Represents summary statistics for matched, blank, and differing fields in account records of an org compared to records in Data.com. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DataAssessmentFieldMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_dataassessmentfieldmetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataAssessmentMetricId`|Data Assessment Metric ID|reference| |18| | |
|`FieldName`|Field Name|string| |255| | |
|`Id`|Data Assessment Field Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Data Assessment Field Metric|string| |255| | |
|`NumMatchedBlanks`|Number of Matched Records that have blanks for this field|int|9| | | |
|`NumMatchedDifferent`|Number of Matched Records that have different value for this field than Data.com|int|9| | | |
|`NumMatchedInSync`|Number of Matched Records that have the same value for this field as Data.com|int|9| | | |
|`NumUnmatchedBlanks`|Number of Unmatched Records that have blanks for this field|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

