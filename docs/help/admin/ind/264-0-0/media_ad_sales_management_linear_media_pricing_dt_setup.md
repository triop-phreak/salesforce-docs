---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6ecac0b8f64d27a1080e7c80b7b43e457358f51caaa76eb35abf4a9e7cf4a8c
title: Create Decision Tables for Pricing Linear Media Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_linear_media_pricing_dt_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_media_pricing_dt_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c0ad8aeee9b2129abbca26b7c01a97ba951f603b41348fd49ba400927e2369f
description: Create decision tables to determine the base unit price of a linear media product, based on various input parameters.
products:
  - Media
release: "264"
---
# Create Decision Tables for Pricing Linear Media Products

Create decision tables to determine the base unit price of a linear media product, based on various input parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Create a decision table for the rate card. In the table, set:

- Ad Space Spec Name in the input column to identify the specific ad inventory
- Break Position in the input column to specify placement, for example, first or last
- Day of the Week in the input column to target specific days, for example, Monday, Tuesday or Wednesday
- Output column to Unit Price to obtain the base rate

Set up a decision table to configure coefficient to manage the logic for ad creative runtime. Define Ad Creative Size Runtime (Number) for the duration value, and Unit of Measure (Text) for the time unit in the table. Set the output column to Multiplier (Number), and use this multiplier to adjust the split price. For example, define 30 sec as 1.00 or define 60 sec as 2.25.

Create an ad availability configuration record for the decision tables with `linear-rate-card` as the configuration key. Here's a sample snippet:

```json
{
  "RateCardDT": {
    "apiName": "linear_media_spot_pricing”
  },
  "CreativeRuntimeCoefficientDT": {
    "apiName": "GetSlotPriceForLinearMediaBasedOnAdCreativeSizeRuntime”
  },
  "Entities": {
    "AdQuoteLine": {
      "AdRequestedStartDate": "Start Date"
    },
    "AdQuoteLineUnitsSplit": {
      "SplitQuantity": "Spot Quantity"
    },
    "AdQuoteLineAdSpaceSpec": {
      "AdSpaceSpecification.Name": "Ad Space Specification"
    }
  }
}
```

For more information, see [Media Plan Customizations with Decision Tables](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table.htm&type=5&language=en_US).