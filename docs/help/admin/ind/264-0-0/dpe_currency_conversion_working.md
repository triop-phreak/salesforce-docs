---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1c65fed1daadfba0b54fe2bdef906695a45d7ecb93a004ddd5bf0703f64c876
title: How Currency Conversion Works in Each Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_currency_conversion_working.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_currency_conversion_working.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 712cbb1c6f362906f2a95722596ea0358dac0f361b11a21cb2c06708a4edbba5
description: The runtime your definition uses and the currency conversion setting together determine whether CRM Analytics or Data 360 converts currency values or keeps them in their original currency.
products:
  - Cross Cloud
release: "264"
---
# How Currency Conversion Works in Each Runtime

The runtime your definition uses and the currency conversion setting together determine whether CRM Analytics or Data 360 converts currency values or keeps them in their original currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Context

In the CRM Analytics runtime, conversion happens during the data sync phase. In Data 360, conversion happens during transformation. The Monitor Workflow Services shows the currency conversion setting that was applied for each run.

## Currency Conversion On

Conversion of currency values happens during processing. Turn on when you want currency fields consolidated into a single currency for accurate calculations across records that have different source currencies, such as financial reporting, rollups, and comparisons.

CRM Analytics Runtime

By default, definitions with CRM Analytics runtime have currency conversion turned on. You can’t select a target currency for the CRM Analytics runtime. At design time (save, activate, or run), DPE checks whether the writeback node has a currency-type target field. If it does, DPE validates that the writeback user's currency matches the integration user's currency. During the data sync phase, CRM Analytics converts all currencies to the integration user's currency regardless of your org's corporate currency. Data Processing Engine then reads the converted currency fields in your data sources. The transformation and writeback happens on the converted currency value as the writeback user and integration user’s currency matches.

Example: Suppose 1 USD equals 100 INR and the source amount is 1,000 USD. In CRM Analytics, it gets converted to 100,000 INR based on the integration user’s currency of INR. Suppose the transformation doubles the amount, then during execution, the writeback operation stores 200,000 INR as the amount.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_important.png)

Important For update and upsert writeback operations on an existing Salesforce object, DPE preserves the currency fields in the integration user's currency from CRM Analytics. Convert the values back to the original currency in either the DPE definition or a downstream process.

Data 360 Runtime

When you turn on currency conversion for a definition with Data 360 runtime, select a target currency ISO code, such as USD, EUR, or GBP. During design time (at save, activate, or run) if the writeback node has a currency-type target field , DPE validates that the writeback user's currency matches the target currency. During the data transformation, Data 360 converts all currency values to the selected target currency. After transformation, DPE writes back the results with converted values and currencies.

## Currency Conversion Off

Keeps currency fields in their original currency without conversion. Turn off when your data sources have currency fields, but you want to preserve the original currencies or apply your own conversion processes before the update writeback operation.

When creating records, ensure the currency ISO code is mapped during insert writeback operation; otherwise, the DPE uses the writeback user's currency for the new entries.

When you turn off currency conversion for a definition with CRM Analytics runtime, instead of data sync in CRM Analytics, data for data sources (Salesforce objects) is fetched directly from the Salesforce object.

Monitor Workflow services list the data sources that skipped the data sync. In Monitoring Workflow Services, on the Details tab, the Additional Information section has a Data Sources Read Directly field. This field lists the data sources that skipped the data sync.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_note.png)

Note Direct fetching of data from source can see some performance impact on the definition execution time.

By default, definitions with Data 360 runtime have currency conversion turned off.

## Currency Conversion is Set to None

The Data Processing Engine applies no currency handling. Null is the default value for existing definitions that were created before currency conversion was available. Null is set by default for your definitions when your org doesn't have multi-currency enabled. This option isn’t visible on the UI.

Here’s the matrix that helps you understand these various currency conversion scenarios.

       
| Currency Conversion | Runtime Platform | Source Currency | Target Currency ISO | Writeback Operation | Currency Field Behavior | Data Retrieval Mode | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| None | Any | Any | Not Applicable | Any | No conversion; amounts and currency codes stored as-is | Not Applicable | Default behavior for existing active definitions; no multi-currency handling in the org. |
| Enabled | Data 360 | USD | INR | Insert | All currency amounts converted to INR. | Data Transformation | Conversion happens in the Data 360transform layer during transformation. |
| Enabled | Data 360 | EUR | INR | Upsert | All currency amounts converted to INR. | Data Transformation | Upsert matches on external ID, writes converted amounts and currency code. |
| Enabled | Data 360 | GBP | INR | Update | All currency amounts converted to INR. | Data Transformation | Update only modifies existing records with converted amounts and currency code. |
| Disabled | Data 360 | USD | Not Applicable | Any | Currency amounts are preserved as USD. | Data Transformation | No conversion applied. Currency code shows the original currency. |
| Enabled | CRM Analytics | USD | Not Applicable | Insert | All currency values are converted to writeback user's currency that matches the integration user’s currency (INR). | Data Sync | Conversion happens during data sync in CRM Analytics. |
| Enabled | CRM Analytics | GBP | Not Applicable | Update/Upsert | All currency values are converted to the integration user’s currency (INR). | Data Sync | Conversion happens before upsert or update operation during data sync in CRM Analytics. |
| Disabled | CRM Analytics | USD | Not Applicable | Update | Currency amounts are preserved as USD as in the original currency. | Direct | Data sync skipped for data sources and data read from a Salesforce object directly. No conversion applied. |
| Disabled | CRM Analytics | USD | Not Applicable | Insert | Amount is not converted but currency ISO code mapped or writeback user currency is shown. | Direct | Data sync skipped for data sources and data read from a Salesforce object directly. |
| Not Supported | On-Demand | Any | Not Applicable | Any | Not Supported | Direct | Currency conversion can’t be set for on-demand definitions. |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_example.png)

Example

Data 360 with Currency Conversion Enabled

```json
{
  ...
  "executionPlatformType": "CDP",
  "currencyConversion": "Enabled",
  "targetCurrencyIsoCode": "USD",
...
}
```

CRM Analytics with Currency Conversion Enabled

```json
{
    ...
"executionPlatformType": "CRMA",
  "currencyConversion": "Enabled",
...
}
```