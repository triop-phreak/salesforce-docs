---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 313facb90bc00a6def7fa9551ed96b1cf10cfc1da95faee74539f8530f23a5f9
title: Configure Ad Availability View Config for Record Linear Media Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_linear_media_pricing_json_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_media_pricing_json_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3af83c75bb68c57e37f374bb8810a44bac1288eff65dc6d2aa8a1e995166a1bb
description: Set up pricing for linear media products by updating the Ad Availability View Config record, managing decision tables, and defining creative runtime coefficients.
products:
  - Media
release: "264"
---
# Configure Ad Availability View Config for Record Linear Media Pricing

Set up pricing for linear media products by updating the Ad Availability View Config record, managing decision tables, and defining creative runtime coefficients.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Update the Ad Availability View Config record with the `linear-rate-card` configuration type, and the active status set to `TRUE`. Use this configuration snippet as an example:

```json
{
  "Frequency": {
    "Daily": {
      "RateCardDT": {
        "apiName": "Linear_Rate_Card_Daily"
      },
      "CreativeRuntimeCoefficientDT": {
        "apiName": "Linear_Creative_Runtime_Coefficient"
      },
      "Entities": {
        "AdQuoteLineAdSpaceSpec": {
          "AdSpaceSpecification.Name": "Ad Space Spec Name"
        },
        "AdQuoteLine": {
          "BreakPlacement": "Break Position"
        },
        "AdQuoteLineUnitsSplit": {
          "DAY(StartDate)": "Day of the Week"
        }
      }
    },
    "Weekly": {
      "RateCardDT": {
        "apiName": "Linear_Rate_Card_Weekly"
      },
      "CreativeRuntimeCoefficientDT": {
        "apiName": "Linear_Creative_Runtime_Coefficient"
      },
      "Entities": {
        "AdQuoteLineAdSpaceSpec": {
          "AdSpaceSpecification.Name": "Ad Space Spec Name"
        },
        "AdQuoteLine": {
          "BreakPlacement": "Break Position"
        },
        "AdQuoteLineUnitsSplit": {}
      }
    }
  }
}
```

The fields in this sample snippet are described here:

- `Linear_Rate_Card_Daily` and `Linear_Rate_Card_Weekly`: The API name of the main pricing rate card, which is `RateCardDT`.
- `Linear_Creative_Runtime_Coefficient` : The API name for the runtime multiplier decision table, which is `CreativeRuntimeCoefficientDT`.
- `BreakPlacement`: The break position placement in the rate card.
- `DAY(StartDate)`: The day when the rate card gets applied from. Applicable only for daily frequency.