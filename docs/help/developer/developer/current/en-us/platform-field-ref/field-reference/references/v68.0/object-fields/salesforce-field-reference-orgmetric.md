---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fb2ce49a5bdc9b88eec08c57d172238a54907e9e70a2c313e328b84f9588c6b
title: OrgMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orgmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orgmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9318b9f41c305e8b795d1f8d5a6609363014e3a4cf6efab8e477bf99c93808e3
products:
  - Salesforce Platform
---

# OrgMetric

Represents a feature or metric that Salesforce Optimizer evaluates. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrgMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orgmetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FeatureType`|Feature Type|picklist| |40| | |
|`Id`|Org Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LatestOrgMetricScanSummaryId`|Org Metric Scan Summary ID|reference| |18| | |
|`Name`|Org Metric|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

