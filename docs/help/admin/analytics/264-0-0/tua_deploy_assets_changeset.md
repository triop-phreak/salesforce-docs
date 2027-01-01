---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0d97645dcf3be1f2f339116a3d99690754b74c6327d795c031482c90278fdc2
title: Deploy Tableau Next Assets with Change Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_deploy_assets_changeset.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_assets_changeset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5ad6a59baa677d06eb62ad17a64cdf4661359f83f610b511db795395ed9a1f4
description: Deploy your Tableau Next workspaces, visualizations, and dashboards using an outbound change set to your target home and companion orgs.
products:
  - Tableau Next
release: "264"
---
# Deploy Tableau Next Assets with Change Sets

Deploy your Tableau Next workspaces, visualizations, and dashboards using an outbound change set to your target home and companion orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26048e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26048e54 ">To create and edit Tableau Next assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26048e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26048e54 ">To create, edit, or upload outbound change sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26048e54 ">Create and Upload Change Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26048e54 ">To deploy inbound change sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26048e54 ">Deploy Change Sets AND Modify Metadata Through Metadata API Functions</td>

          </tr>
        </tbody>
      </table>

## Create Your Change Set

1. From Setup, enter Outbound Change Sets in the Quick Find box, then select **Outbound Change Sets**.
2. To create a change set, click **New**.
3. To add components, click **Add**.
4. Select your Tableau Next assets, listed as AnalyticsWorkspace, AnalyticsVisualization, and AnalyticsDashboard component types. Then, click **Add to Change Set**.
5. Optionally, click **View/Add Dependencies** to add dependent components.
    
    Dependent components rely on the existence of other components. Unless you’re certain that the dependent components exist in every org this change set will be deployed to, add dependent components to the change set.

## Deploy Your Change Set to Your Target Org

1. Upload your change set to the target org that you want to send the change set to.
2. In the target org, from Setup, enter Inbound Change Sets in the Quick Find box, then select **Inbound Change Sets**.
3. Find your change set and click **Deploy**.

#### See Also

- [Outbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_outbound.htm&language=en_US)
- [Inbound Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_inbound.htm&language=en_US)