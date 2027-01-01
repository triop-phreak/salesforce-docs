---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71a076891eed8f968831c47f5ea95eb587cd4444fce5251d379c775146ff9d09
title: Run Reports in the Background
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_background.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_background.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dd30233b1a3a3aa6d3bc48e8da06b4fc871c76ba8799a10eed431ebc9e1c6bc
description: Run large reports in the background so you can keep working in Salesforce without waiting for results to display. This is a good way to run data-intensive reports that might otherwise time out due to the large number of report results.
products:
  - Cross Cloud
release: "264"
---
# Run Reports in the Background

Run large reports in the background so you can keep working in Salesforce without waiting for results to display. This is a good way to run data-intensive reports that might otherwise time out due to the large number of report results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16198e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16198e82 ">To export reports to the background:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16198e82 ">Background Report Export</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16198e82 ">To view reports exported to the background by other users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16198e82 ">
              <p>Background Report Export</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All
                Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16198e82 ">To manage reports exported to the background by other users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16198e82 ">
              <p>Background Report Export</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Reports exported to the background run sequentially, one at a time. Therefore, the latest report exported to the background runs after all reports previously exported to the background finish running.

You can export an unlimited number of reports to the background.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Running reports in the background is only supported in the Report Wizard. The Report Builder doesn’t support running reports in the background.

1. **[Export a Report to Run in the Background](https://help.salesforce.com/s/articleView?id=analytics.reports_background_export.htm&release=264.0.0&type=5)**  
    To set up a report to run in the background, you have to export it in a special way.
2. **[View and Manage Background Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_background_manage.htm&release=264.0.0&type=5)**  
    After you've set up a report to run in the background, you can view and manage it from the background report exports list.

#### See Also

- [Create a Custom Report in Accessibility Mode](https://help.salesforce.com/s/articleView?id=analytics.creating_a_new_custom_report.htm&release=264.0.0&type=5 "You can create a custom report using the custom report wizard.")
- [Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&release=264.0.0&type=5 "When you have questions about your Salesforce data, like “How much revenue did we earn in the South East last quarter?”, “Which lead source is generating the most closed opportunities?”, or “What is the average age of all open cases?”, build a report to get the answers.")
- [Customizing Reports in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_what_is.htm&release=264.0.0&type=5 "Report builder is a visual editor for reports. The report builder screen lets you work with report fields and filters, and shows you a preview of your report with just some of the data.")
- [Export a Report](https://help.salesforce.com/s/articleView?id=analytics.reports_export.htm&release=264.0.0&type=5 "You can export report data to a spreadsheet.")