---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e3125090c0ff4ff118ad7165ad8d8ba9055e3262659d197b4e9a53e7b745e77
title: Compare Data Across Data Model Objects with Joined Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_joined_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_joined_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7948289718bba7027646fa186a579ac3e4802ede8a5f2bdb1f1d7a0d991e40cd
description: Use joined reports to compare data from multiple Data Model Objects (DMOs) in a single report. Create separate report blocks from report types based on different DMOs, and group them across blocks using a shared common field to compare data side by side.
products:
  - Cross Cloud
release: "264"
---
# Compare Data Across Data Model Objects with Joined Reports

Use joined reports to compare data from multiple Data Model Objects (DMOs) in a single report. Create separate report blocks from report types based on different DMOs, and group them across blocks using a shared common field to compare data side by side.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Joined reports in Data 360 reports support report types built from Data Model Objects (DMOs) only. Each report block must share at least one common field with the base block.

![Joined reports in Data 360 reports](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/dcr_creating_joined_reports.png)

Joined reports in Data 360 reports use the same reporting model as joined reports in Lightning reports. You can use report blocks, cross-block grouping, principal report types, cross-block summary formulas, and block-level filters. For more information, see [Combine Different Types of Information in a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_joined.htm&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_example.png)

Example

- Compare email engagement and website engagement by individual.
- Compare email click activity and closed opportunities by customer.
- Compare product views and sales orders by product.

- **[Build a Joined Data 360 Report](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_joined_reports_build.htm&release=264.0.0&type=5)**  
    Create a joined Data 360 report to compare data from related Data Model Objects (DMOs) in a single report. Joined Data 360 reports use the same report blocks, grouping, filtering, and cross-block summary formulas as the joined reports in Lightning reports.
- **[Considerations for Joined Reports in Data 360 Reports](https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_joined_reports_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when working with joined reports in Data 360 reports.