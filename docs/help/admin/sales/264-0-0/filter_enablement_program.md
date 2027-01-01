---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a0da819de5b46e54c7add51b0f2c59b63307efff9539bf5a2ee1204cc38f53
title: View the Enablement Dashboard from the Dashboards Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/filter_enablement_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.filter_enablement_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50496db8ca799a79ca9fd57f3809248fc9a1649283c16cbc72c5bfa8b2f60e4f
description: For a sales program in Lightning Experience, you can open the prebuilt dashboard from the Dashboards page. With a few extra steps, filter the dashboard to see analytics for a specific program.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# View the Enablement Dashboard from the Dashboards Page

For a sales program in Lightning Experience, you can open the prebuilt dashboard from the Dashboards page. With a few extra steps, filter the dashboard to see analytics for a specific program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>, Editions for an additional cost</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6298e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">To view the prebuilt Enablement dashboards and reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">Design and Deliver Enablement Programs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">To create and customize Enablement dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">Create and Customize Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">To create and customize Enablement reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">Create and Customize Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">To manage dynamic dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">Manage Dynamic Dashboards</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">To run Enablement reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">Run Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">To view your team’s dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6298e66 ">View My Team’s Dashboards</td>

          </tr>
        </tbody>
      </table>

When you open the prebuilt dashboard from a specific Enablement program’s View Analytics button, the dashboard is already filtered to the program. When you open a dashboard from the Dashboards page, apply dynamic filtering to view analytics for a specific program. If you cloned the prebuilt dashboard, you can open the cloned dashboard only from the Dashboards page.

If you opt in to the Unified Home experience for analytics, reports and dashboards across Salesforce are aggregated under one Analytics tab. See [Manage Your Reports and Dashboards in Analytics Home](https://help.salesforce.com/s/articleView?id=analytics.analytics_home.htm&language=en_US).

1. From the App Launcher, find and select **Dashboards**.
2. Select **All Folders**.
3. Select the **Enablement Dashboard Release Name** folder.
4. Select **Enablement Dashboard**.
5. From the dashboard, click **Edit**.
6. Next to Program Name, click the pencil icon.
7. In the Edit Filter window, click **Add Filter Value**.
8. Keep Operator as equals.
9. In the Value field, enter the program name.
    
    ![The Edit Filter window where you insert the program name you want to see data for.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/enablement/images/dashboard_filter_editing.png)
10. Click **Apply**, then **Update**.

Data for the program now appears in your dashboard.