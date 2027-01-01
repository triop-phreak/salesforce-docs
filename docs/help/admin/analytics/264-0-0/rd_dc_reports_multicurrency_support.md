---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7741f762a6b04f9475b4f26d1ac126d078337b0b7ac83b9c96b74bff5a6e858
title: Currency Support in Data 360 Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_multicurrency_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_multicurrency_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07f38b5935cc883d87611645203022f2d92cb675d6c4e7d14823c980808086f6
description: Data 360 reports support the currency data type. Reporting behavior depends on whether the org uses a single currency or multiple currencies. Currency support works across Data Model Objects, Calculated Insights, and Semantic Data Models.
products:
  - Cross Cloud
release: "264"
---
# Currency Support in Data 360 Reports

Data 360 reports support the currency data type. Reporting behavior depends on whether the org uses a single currency or multiple currencies. Currency support works across Data Model Objects, Calculated Insights, and Semantic Data Models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

How a report renders currency depends on whether the org uses a single currency or multiple currencies. This topic covers both scenarios. To turn on multicurrency, see [Enable Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency.htm&language=en_US).

## How Currency Support Works in Single-Currency Orgs

A single-currency org uses one currency for all records. Data 360 reports show currency values with the org's currency symbol, such as $100. These reports don't add converted columns or currency code columns, because there's only one valid currency. Totals, sorting, filtering, and grouping use the corporate currency. There is no report currency.

## How Currency Support Works in Multicurrency Orgs

In a multicurrency org, a report shows two columns for each currency field: the original column and a converted column. The converted column shows the value in the selected report currency. Totals, subtotals, sorting, filtering, and grouping use the converted value in the report currency.

## Key Terms

Corporate currency

The main currency set by your admin for the whole company. It matches your headquarters' revenue reporting and acts as the base for all exchange rates.

Conversion Rates

The currency conversion rates between the corporate currency and the multiple currencies used by your organization. Your admin maintains these rates.

Personal Currency

The default currency tied to an individual user's personal settings. It determines how currency amounts show up in reports and quotes for that specific user.

Active Currency

A currency in which your organization does business. Only active currencies can be entered in opportunities, forecasts, and other items.

Inactive Currency

A currency that your organization no longer uses. You may have existing records that use inactive currencies, but you can’t enter new amounts using inactive currencies.

Record currency

A record currency is the specific currency assigned to an individual record (like an Opportunity or Account) when multiple currencies are enabled. It ensures that all currency fields on that specific record use the same currency type rather than forcing everything into the company's main corporate currency.

- **[Use Multiple Currencies in Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_multicurrency_set_report_currency.htm&release=264.0.0&type=5)**  
    Use a report currency to analyze data that contains currency values from multiple countries or business units. Convert currency fields to a single reporting currency so you can accurately compare, sort, filter, group, and summarize records in the same report.
- **[Considerations for Currency Support in Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_multicurrency_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using multiple currencies in Data 360 reports.