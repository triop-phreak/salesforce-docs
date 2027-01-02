---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 305903a964cbf5491dc325c8efce6006e90e0aa8c6d44892256a523bf297360b
title: OrgMetricScanSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orgmetricscansummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orgmetricscansummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 675edafda44a850f63de8338e2d65f7a5db68e3307a28263d1de30ab89ea05ee
products:
  - Salesforce Platform
---

# OrgMetricScanSummary

Represents the results summary for a specific feature in a Salesforce Optimizer evaluation. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrgMetricScanSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orgmetricscansummary.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ErrorMessage`|Error Message|picklist| |40| | |
|`FeatureLimit`|Limit|int|9| | | |
|`Id`|Org Metric Scan Summary ID|id| |18| | |
|`ImplementationEffort`|Implementation Effort|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemCount`|Count|int|9| | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Org Metric Scan Summary|string| |255| | |
|`OrgMetricId`|Org Metric ID|reference| |18| | |
|`PercentUsage`|Percent Usage|percent| | |3|0|
|`ScanDate`|Scan Date|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Unit`|Unit|string| |64| | |

