---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b531871c8248c9c7165cdd977c61db8dded0c083ab0d39bb83fbc727b6a6f48
title: OrgMetricScanResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orgmetricscanresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orgmetricscanresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a468d800dd8d90e5bc640e607cf0c508f584c1083ced12cce98e66e251863aac
products:
  - Salesforce Platform
---

# OrgMetricScanResult

Represents data or an item associated with a feature’s results in a Salesforce Optimizer evaluation. For example, for the Custom Field Limit feature, an OrgMetricScanResult object represents an object flagged for approaching the custom field limit. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrgMetricScanResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orgmetricscanresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Date`|Date|datetime| | | | |
|`Flags`|Flags|int|9| | | |
|`Id`|Org Metric Scan Result ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemStatus`|Status|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Org Metric Scan Result|string| |255| | |
|`Object`|Object|string| |255| | |
|`OrgMetricScanSummaryId`|Org Metric Scan ID|reference| |18| | |
|`Profile`|Profile|int|9| | | |
|`Quantity`|Quantity|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|string| |255| | |
|`Url`|Url|url| |255| | |
|`User`|User|string| |255| | |

