---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a93e36f47fe9a05e9a6e351091128f0d5ee780d8676b65bc2cb205bf428e6a00
title: Considerations for Currency Support in Data 360 Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_multicurrency_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_multicurrency_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1aa129824f95e491c28f303040312593e9f864f06ea892e55d419afa634145c
description: Keep these considerations in mind when using multiple currencies in Data 360 reports.
products:
  - Cross Cloud
release: "264"
---
# Considerations for Currency Support in Data 360 Reports

Keep these considerations in mind when using multiple currencies in Data 360 reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- After you enable multiple currencies in Company Information, the setting can't be turned off. For more details, see [Manage Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_currency.htm&language=en_US)
- The converted currency column shows the currency values based on report currency.
- In Data 360 reports, currency fields are grouped using their converted value in the report currency. The grouping column displays these values using the report currency's ISO code, regardless of the original currency ISO code shown in the detail column. This grouping remains consistent whether you sort the report in ascending or descending order.
- Currency filters accept numeric values only. Enter values without a currency code. The filter uses the report currency to compare the entered value with each record's converted value. For example, if the report currency is USD, enter **1000** to find records with a converted value of 1000 USD.
- When filtering on currency values, the value displayed in the report might not match the value used for filtering. For example, a value displayed as 54.00 might be stored as 54.0000023. An equals filter for 54 doesn't return this record because the values don't match exactly. To find records reliably, use a range filter or enter the exact value, including all decimal places. You can't filter reports directly on a converted currency column. Instead, apply your filters to the original currency column.
- If a record uses a null currency or a currency without a configured conversion rate, Data 360 reports can't convert the record amount. In this case, you can't add the Currency or Converted Currency columns to the report, and an error is shown that conversion rates are missing. To enable currency conversion, add the missing conversion rate in Setup > Manage Currencies. You can still apply bucketing and row-level formula to the Currency column, but summary formula isn't supported.
- The converted currency column is available only in reports that support detail rows. Data model object (DMO) reports display the converted currency column when detail rows are enabled. Semantic data model (SDM) and calculated insight object (CIO) reports don't support detail rows, so the converted currency column isn't available in those reports.