---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248c15cdc575cfc2a22f9d556069e31858f3ac9fbc39cf5fae17391c3f532c70
title: Build a Joined Data 360 Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_dc_reports_joined_reports_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_dc_reports_joined_reports_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b010d9ece2630af11ca4a02446ed5f063e0908d7b270d9f796af407ca403ad8a
description: Create a joined Data 360 report to compare data from related Data Model Objects (DMOs) in a single report. Joined Data 360 reports use the same report blocks, grouping, filtering, and cross-block summary formulas as the joined reports in Lightning reports.
products:
  - Cross Cloud
release: "264"
---
# Build a Joined Data 360 Report

Create a joined Data 360 report to compare data from related Data Model Objects (DMOs) in a single report. Joined Data 360 reports use the same report blocks, grouping, filtering, and cross-block summary formulas as the joined reports in Lightning reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before you create a joined report in Data 360 report:

- Confirm that each block you plan to add shares at least one common DMO with the base or primary block.

1. In the report builder, create a Data 360 report or open an existing report.
2. Change the report format to **Joined**.
    
    The report builder adds the current report type as the base block. For more information, see [Create a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_create.htm&language=en_US).
3. Add blocks to the joined report. For more details, see [Add a Report Type to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_adding_report_types.htm&language=en_US) and [Add a Block](https://help.salesforce.com/s/articleView?id=analytics.reports_adding_blocks.htm&language=en_US).
4. Group the blocks by a shared dimension.
    
    You can group across report blocks only by fields that exist in every active block. Fields that exist in only one block appear only in that block and can't be used to group other blocks. For more information, see [Work with Blocks](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_blocks.htm&language=en_US).
5. Save the report.

After you save the report, you can configure additional joined report features by following the same procedures that you use for joined reports in Lightning reports.

- To add cross-block summary formulas, see [Summary Formulas with Joined Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_csf_joined_reports.htm&language=en_US) and [Add a Summary Formula to a Joined Report](https://help.salesforce.com/s/articleView?id=analytics.reports_joined_custom_summary_formulas.htm&language=en_US).
- To add block-level filters, see [Work with Blocks](https://help.salesforce.com/s/articleView?id=analytics.reports_working_with_blocks.htm&language=en_US).