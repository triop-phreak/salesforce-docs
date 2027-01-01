---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a674f6e35c6bdadebfa05d490fa1bc7a26a2179afa89261202db3435b2fff664
title: Use a Tabular Report in a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_tabular_in_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_tabular_in_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aebdf19682578077be2d22340680b7e1dfbeaabeba39230e197b72021bc06a7
description: You can use a tabular report as the source report for a dashboard table or chart widget if you limit the number of rows it returns.
products:
  - Cross Cloud
release: "264"
---
# Use a Tabular Report in a Dashboard

You can use a tabular report as the source report for a dashboard table or chart widget if you limit the number of rows it returns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d15924e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15924e85 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15924e85 ">
              <p>Create and Customize Reports </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Report Builder</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Select **Add** | **Row Limit**.
2. Set the row limit to 10, 25, or Custom. If you chose custom, enter a number between 1 and 99.
3. Set the sort by and sort order options. If you selected **Limit Rows by this Field** for a column, these options are already set.
4. Click **OK**.
5. Click **Dashboard Settings** in the toolbar.
6. Enter a name and value to use in dashboard tables and charts. Tables show both the name and value. Charts are grouped by name.
7. Click **OK**.

You can now use this tabular report as the source report for a dashboard widget. When you create a dashboard widget to display your tabular report, you can use the dashboard widget editor to override the settings you chose in Dashboard Settings.