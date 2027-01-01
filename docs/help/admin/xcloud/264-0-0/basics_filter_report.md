---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e4779f552d0384936cba864bd15736600ca63b348c05c7c603618f9e6469fdc
title: Filter Your Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_filter_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_filter_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0dfc4d79d4aa42bfea87938262b1320750247dd66f83c4c5f4780bf9ca3dcf8
description: Does your report give you more data than you need? Use filters to pare down your report until it only shows the data that you want.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Filter Your Report

Does your report give you more data than you need? Use filters to pare down your report until it only shows the data that you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29497e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e84 ">To create, edit, and delete reports:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e84 ">
                <p>Create and Customize Reports</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Report Builder</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e84 ">To create custom list views:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e84 ">Read on the type of record included in the list</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e84 ">To create, edit, or delete public list views:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e84 ">Manage Public List Views</td>

            </tr>
          </tbody>
        </table>

Let’s say you have a report of Accounts with fields like State and Annual Revenue. The report already has these filters:

- State includes California, Arizona, Nevada
- Annual Revenue greater than 1000000

These two filters return results for all accounts in California, Arizona, and Nevada that generate an annual revenue greater than $1,000,000. Now you also want to filter by industry, specifically, the Banking industry. Here’s how you do that.

1. On the Reports or Analytics tab, click a report to open it.
2. Click **Edit**.
3. Select the **Filters** panel.
4. Choose a field from the **Add filter** picklist. In our account filter example, you’d select `Industry`. Which filters are available in your organization depends on the fields that your administrator set up for account records.
5. Select an operator for the filter and type the filter value in the next field. In our account filter example, you’d select **equals** and type `Banking`.
6. Click **Apply**.

Now your report shows Banking industry Accounts in California, Arizona, and Nevada with an annual revenue above $1,000,000.00.

#### See Also

- [Filter Report Data](https://help.salesforce.com/s/articleView?id=analytics.reports_builder_filtering_overview.htm&type=5&language=en_US)

## Filter Your Report in Salesforce Classic

Use filters to pare down your report until it only shows the data that you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29497e300">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e300 ">To create, edit, and delete reports:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e300 ">
                  <p>Create and Customize Reports</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Report Builder</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e300 ">To create custom list views:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e300 ">Read on the type of record included in the list</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e300 ">To create, edit, or delete public list views:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29497e300 ">Manage Public List Views</td>

              </tr>
            </tbody>
          </table>

1. On the Reports tab, click a report to open it.
2. Click **Customize**.
3. Click **Add** and select a Field Filter from the list.
    
    A new filter row appears below the other two filters.
4. Click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/report_builder_group_menu_arrow.png) next to the filter field and select a filter.
    
    In our account filter example, you’d select **Industry**. Which filters are available in your organization depends on the fields that your administrator set up for account records.
5. Select an operator for the filter and type the filter value in the next field.
    
    In our account filter example, you’d select **equals** and type _Banking_.
6. Click **Save**.