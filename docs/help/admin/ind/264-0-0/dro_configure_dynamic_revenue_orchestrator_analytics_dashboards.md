---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d9cc1dabbdb8d1805ff8cb28a9abe6128317ba6491af3b1918a9cd0748ce616
title: Configure Dynamic Revenue Orchestrator Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_configure_dynamic_revenue_orchestrator_analytics_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_configure_dynamic_revenue_orchestrator_analytics_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ed3e0c6bf37a125990a6b9e517e4f693978b0a5414616e0987214a56a99a1fe
description: Add the delivered Order Analysis and Order Details dashboards to your home page and order record page, respectively. Use filters to further refine the details to be displayed on charts and graphs.
products:
  - Revenue Cloud
release: "264"
---
# Configure Dynamic Revenue Orchestrator Analytics Dashboards

Add the delivered Order Analysis and Order Details dashboards to your home page and order record page, respectively. Use filters to further refine the details to be displayed on charts and graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206793e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206793e73 ">For fulfillment manager to configure dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206793e73 ">
              <p>Tableau Next Consumer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206793e73 ">For admin to configure dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206793e73 ">
              <p>Tableau Next User </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Dynamic Revenue Orchestrator**.
2. On the Dynamic Revenue Orchestrator Home page, select the Edit Page option from the Setup menu.
3. From the Standard components in the left panel, drag and drop the **Tableau Next Dashboard** into your home page layout.
4. From the Dashboard field, select **Order Analysis**.
5. Click the Add Filter button and define the filter using the Select Data Model and Field settings.
6. Save your changes and activate the dashboard.
    
    Similarly, you can apply the Order Details dashboard to your Order Record details page layout and configure the filters.