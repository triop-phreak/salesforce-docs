---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50ebc30748ee5aaa82af1a9717b6b44a36ad3c7ae586f6c597e7452c03d72a9a
title: AssetStatePeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-assetstateperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-assetstateperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e3a27f472adae8c3e7365b0caf1ca4ac75487462d98c213ca44c9ba9364a36a
products:
  - Salesforce Platform
---

# AssetStatePeriod

Represents a time span when an asset has the same quantity, amount, and monthly recurring revenue (MRR). An asset has as many asset state periods as there are changes to it (asset actions) during its lifecycle. The dashboard and related pages show the current asset state period. The fields can’t be edited. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AssetStatePeriod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_assetstateperiod.htm) in the *Object Reference for the Salesforce Platform* and *Transaction Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`ApplUnitPriceUpliftPct`|Applied Unit Price Uplift Percent|percent| | |5|2|
|`AssetId`|Asset ID|reference| |18| | |
|`AssetStatePeriodNumber`|Name|string| |255| | |
|`BillingFrequency`|Billing Frequency|picklist| |255| | |
|`BindingInstanceTargetId`|BindingInstanceTarget ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Discount`|Discount|percent| | |5|2|
|`DiscountAmount`|Discount Amount|currency| | |18|2|
|`EndDate`|End Date|datetime| | | | |
|`Id`|Asset State Period ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`Mrr`|Monthly Recurring Revenue|currency| | |18|2|
|`PriceRevisionPolicyId`|Price Revision Policy ID|reference| |18| | |
|`PricingContractId`|Contract ID|reference| |18| | |
|`Quantity`|Quantity|double| | |14|2|
|`RampIdentifier`|Ramp Identifier|string| |255| | |
|`RampUpliftType`|Ramp Uplift Type|picklist| |255| | |
|`SegmentIdentifier`|Segment Identifier|string| |255| | |
|`SegmentName`|Segment Name|string| |255| | |
|`SegmentType`|Segment Type|picklist| |255| | |
|`StartDate`|Start Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitPrice`|Unit Price|currency| | |18|2|
|`UnitPriceUplift`|Unit Price Uplift|percent| | |5|2|

