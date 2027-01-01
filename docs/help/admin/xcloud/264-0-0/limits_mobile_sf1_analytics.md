---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c49e7019ec76199f8e503372fb013108636e5e215578110fa9f60c68ddb9baf
title: "Reports and Dashboards: What’s Different or Not Available in the Salesforce Mobile App"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/limits_mobile_sf1_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.limits_mobile_sf1_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8479ea0699411d24067c32c7d921e5bda86fab7c0c2727322fb5f35342253c6
description: Reports and dashboards have some limitations and differences in the Salesforce mobile app, such as the maximum number of rows displayed in reports, the absence of joined reports, and the inability to create, edit, or delete reports and dashboards. Dashboards have a single-column layout on phones and up to two columns on tablets, and report charts are only available after drilling into a dashboard component's report.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Reports and Dashboards: What’s Different or Not Available in the Salesforce Mobile App

Reports and dashboards have some limitations and differences in the Salesforce mobile app, such as the maximum number of rows displayed in reports, the absence of joined reports, and the inability to create, edit, or delete reports and dashboards. Dashboards have a single-column layout on phones and up to two columns on tablets, and report charts are only available after drilling into a dashboard component's report.

## Reports

Considerations When Using Reports in the Salesforce Mobile App

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d7393e44">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d7393e47">Notes About Salesforce Mobile App Availability</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e44 ">Number of Rows Displayed</td>

            <td data-label="Notes About Salesforce Mobile App Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e47 ">Reports display a maximum of 2,000 rows, the same as on the desktop Salesforce
              site.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e44 ">Groupings</td>

            <td data-label="Notes About Salesforce Mobile App Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e47 ">When you view a report with groupings, the groupings display as columns at the
              end of the report.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e44 ">Report Formats</td>

            <td data-label="Notes About Salesforce Mobile App Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e47 ">Summary reports, matrix reports, and tabular reports are available, but matrix
              and summary reports are shown in tabular format. Joined reports aren’t
              available.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e44 ">Conditional Highlighting</td>

            <td data-label="Notes About Salesforce Mobile App Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e47 ">You can’t view reports that show conditional highlighting.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e44 ">Filters</td>

            <td data-label="Notes About Salesforce Mobile App Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d7393e47 ">
              <p>When you open a report from the Reports tab, you can't filter the
                report.</p>
              <p style="margin-bottom:0;">When you tap a dashboard component to open the source report, you can
                filter the report by tapping a value on the chart. If the source report is a
                tabular or joined report, then you can’t filter it.</p>
            </td>

          </tr>
        </tbody>
      </table>

Report Features Not Available

- Create, edit, or delete reports
- Export
- Print
- Feed
- Schedule report refreshes
- Subscribe
- Joined reports
- Historical trend reports
- Add to campaign
- Role hierarchy
- Custom summary formula fields
- Folders
- Hide details
- Summary information (grand totals, subtotals, summarized fields, record counts, and so on)

Other Notes about Using Reports

- You can’t drill into reports.
- When you view a report with more than 25 summary fields, you receive an error message.
- The Salesforce mobile app can’t render reports via URLs that use dynamic parameter values. If you modify a URL to pass parameters into reports, the app shows a blank screen (a report record with no returned results).

## Dashboards

Considerations When Using Dashboards

 
| Feature | Notes about Salesforce Mobile App Availability |
| --- | --- |
| View As | As in the desktop Salesforce site, you can only run dashboards as a user in your role hierarchy. However, in the Salesforce mobile app you can choose from all users in your organization. If you select a user outside your role hierarchy, you get an error. |
| Dashboard Layout | Dashboards display in a single-column layout on phones, and up to a two-column layout on tablets. |

Dashboards Features Not Available

- Create, edit, or delete dashboards
- Feed
- Schedule
- Link from a dashboard component to a website or email address
- Visualforce components on dashboards
- Folders

Other Notes about Using Dashboards

In some situations, data displayed in a dashboard component can get out of sync with data in the report that's displayed on the same page. When a dashboard component’s data doesn’t match the report, one of these things is happening:

- The dashboard is being refreshed as the configured user or the running user, while a report is always run as the current user.
- The report was refreshed more recently than the dashboard. A report is refreshed every time you look at it (assuming you aren’t working offline). But a dashboard component is refreshed only when the dashboard it belongs to is refreshed.

The same temporary mismatch can occur in the desktop site, but there you see reports and dashboard charts on separate pages. You see the report and the dashboard chart on the same page.

## Charts

Other Notes about Using Charts

- Report Charts are only available after drilling into a dashboard component’s report. Report charts aren’t available from the Reports tab.
- Embedded report charts don’t link to the source report.
- Stacked bar reports can allow users to drill down on data regions.