---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9478e81e2dc79f1bf560853e61b3c7593590a0411bbf24ec70d83362a6db385
title: View Filtered Source Reports in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_view_filtered_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_view_filtered_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70bfc99fc3cda67529e8f3ecedcf66075f8ce2490f5b8d01f461c258ae141930
description: Want to know more about the data shown in a dashboard chart? Click a chart segment, axis label, or legend to view a filtered version of the source report.
products:
  - Cross Cloud
release: "264"
---
# View Filtered Source Reports in Lightning Experience

Want to know more about the data shown in a dashboard chart? Click a chart segment, axis label, or legend to view a filtered version of the source report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56539e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56539e59 ">
              <p style="margin-bottom:0;">To view filtered source reports:</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56539e59 ">Run Reports</td>
          </tr>
        </tbody>
      </table>

For example, click the Prospecting segment of an opportunity pipeline funnel chart to open and filter the source report by Stage equals Prospecting.

1. Open a dashboard.
2. Click a chart segment, axis label, or legend.

The source report opens. The segment you click (plus any applied dashboard filters) appear as linked filters when the report opens.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Linked filters don't persist after you leave the report and you can't edit them directly.

To open the filtered source report in a new tab, hold down **CTRL** on Windows® or **Command** on MacOS® and click a chart segment.

If a chart displays one of these types of data, the source report doesn’t filter:

- Encrypted strings
- Dates fields with month-in-year or day-in-month granularity