---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6167f055a13890355da22cc4a31c39a4387b38849f5d6d0d8eeac4c08966c88f
title: Customize Report Views in the Run Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/lightning_report_builder_run_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.lightning_report_builder_run_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 661396df110705b3e50815bb1006e66b8d6ad651189b43056f1cfcb76976052e
description: Use the power of Lightning Experience when you review and analyze your report records in the run page.
products:
  - Cross Cloud
release: "264"
---
# Customize Report Views in the Run Page

Use the power of Lightning Experience when you review and analyze your report records in the run page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d11476e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11476e62 ">To run reports:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11476e62 ">Run Reports</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11476e62 ">To run reports in shared folders:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11476e62 ">Run Reports AND Access to the shared folder</td>
          </tr>
        </tbody>
      </table>

Review key report metrics in the header of the report run page in Lightning Experience. The Lightning Experience report header displays up to 8 metrics, in the order that they appear in the report, from left to right. These metrics include summaries such as average amounts, grand totals, subtotals, record counts, and formula column results.

![Opportunities by Accounts report with key metrics shown in the report header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/lightning_reports_runpageheader.jpg)

To quickly view or hide a report’s count of rows, detail rows, subtotals, or grand total record, use the toggles in the report footer. For reports grouped by rows and columns (matrix), the footer includes the option to switch between stacked and unstacked summaries view. Stacked summaries appear together, whereas unstacked summaries appear in distinct columns.

![A report showing the toggles in the report footer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/bi/bi_report_footer_toggle.jpg)

Get even more done with the tools in the report header. Using the tools, you can:

- trend a report (available with CRM Analytics license)
- show or hide a chart
- add, remove, or modify report filters
- collaborate with others on the report feed
- refresh the report

![A report showing the tools in the report header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/bi/bi_reportheadertools.jpg)

Viewing jumbo-sized reports in the run page? Column headers are sticky, so, they don’t go out of sight as you page through report records.

You can further customize how the records in the report display. From a column’s action menu, you can sort and group records, and even remove the column. You can also sort by various metrics from a grouping column.

![A report showing the column header action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_column_actionmenu.jpg)

Want to take a closer look at records from a report that's grouped by rows (summary) or grouped by rows and columns (matrix)? On the report run page, select the box next to a primary grouping value you want to drill down. Click **Drill Down**. Specify the field you want to group the results by, and click **Apply**.

![A report showing the drilldown feature](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_drilldown.jpg)

You can also view the record detail rows behind a report that's grouped by rows and columns (matrix). To do so, click the appropriate record in the summary table on the report run page. You can even click in the Total row.

Let’s say you’re looking at the Accounts grouped by Industry report in the run page. If you want to review the records for just a specific industry, click the count for that industry in the summary table.

![Viewing record detail rows for a grouped report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/lex_report_detail_rows.jpg)

Want a more convenient view of summarized metrics in reports that are grouped by rows and columns (matrix)? For a viewer-friendly version of the report with less scrolling required, enable **Stacked Summaries** in the report footer.

![A report with and without stacked summaries](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_report_stacksummary.jpg)

To resize a column width, hover over the column header’s right edge. When the resize cursor appears, drag the edge until the data fits right for you. When you’re done, click the cursor to set the new width.

![A report excerpt showing the resize columns control](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/report_resizecolumn.jpg)