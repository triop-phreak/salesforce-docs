---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd13085c2522a7f8379a094a7810db56cdb083cfab5ddd93c3e1cac4d82a6a68
title: Use Multiple Currencies in Data 360 Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_multicurrency_set_report_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_multicurrency_set_report_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce820971dfc2d80b635a81acfd04c151af92148cd631bf12e6427684939d46af
description: Use a report currency to analyze data that contains currency values from multiple countries or business units. Convert currency fields to a single reporting currency so you can accurately compare, sort, filter, group, and summarize records in the same report.
products:
  - Cross Cloud
release: "264"
---
# Use Multiple Currencies in Data 360 Reports

Use a report currency to analyze data that contains currency values from multiple countries or business units. Convert currency fields to a single reporting currency so you can accurately compare, sort, filter, group, and summarize records in the same report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, complete these prerequisites.

- Set up a [corporate currency](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_corporate.htm&language=en_US).
- Turn on [multiple currencies](https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_corporate.htm&language=en_US) in your org. For details on considerations for enabling multiple currencies, see [Considerations for Enabling Multiple Currencies](https://help.salesforce.com/s/articleView?id=sales.admin_enable_multicurrency_implications.htm&language=en_US).
- Make sure that the currency fields are mapped to the Currency field type in the DMO.

1. Open an existing Data 360 report based on a data model object (DMO), or create a new one.
    
    ![Multicurrency reporting in Data 360 reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/dcr_multicurrency_reporting.png)
2. In the report edit mode, click **Fields**.
    
    The Fields panel displays a converted field for each currency field that’s mapped to the Currency field type in the DMO. If a currency field isn’t mapped to the Currency field type, a converted field isn’t available for that field.
3. From the Fields panel, drag the converted currency field into the Columns section.
    
    The converted field is added as a column on the right side of the report. Place it next to the corresponding currency field to make it easier to compare the values.
4. Select a report currency from the bottom of the report editor.
    
    The values in the converted currency column are displayed in the selected report currency. If you change the report currency, the converted values are recalculated using the new report currency.
5. Save the report.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_example.png)

Example To compare annual revenue across regions, add Annual Revenue (Converted) to the report and group the report by Region. With the report currency set to USD, the report converts annual revenue values stored in USD, EUR, GBP, and JPY to USD before calculating regional subtotals and the grand total.