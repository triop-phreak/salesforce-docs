---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 498ebc2f3c14954483d45a1c48fc8a188bf2daa6cb4a52fb0a3ec575236a91d2
title: DataAssessmentMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-dataassessmentmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-dataassessmentmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07c67445f7ead1a4bc2ba8fdd32d1ecbb55e1f9035d085c7cb117bd55f663ace
products:
  - Salesforce Platform
---

# DataAssessmentMetric

Represents a summary of statistics for fields matched and unmatched in your account records with Data.com account records. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DataAssessmentMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_dataassessmentmetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Data Assessment Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Data Assessment Metric|string| |255| | |
|`NumDuplicates`|Number of Duplicates|int|9| | | |
|`NumMatched`|Number of Matched Records|int|9| | | |
|`NumMatchedDifferent`|Number of Matched Records with different field values|int|9| | | |
|`NumProcessed`|Number of Processed Records|int|9| | | |
|`NumTotal`|Total Number of Records to access|int|9| | | |
|`NumUnmatched`|Number of Unmatched Records|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

