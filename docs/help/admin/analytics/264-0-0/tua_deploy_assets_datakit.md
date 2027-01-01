---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ef8fb02b7d630b0e074953f2bce753a6478d8e199af3c8607d12df45f65b18d
title: Deploy Tableau Next Assets in a Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_deploy_assets_datakit.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_assets_datakit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef511363fc3d4f62145c9e8ef9d9441107f302e8f35e90b62c8fc91e0c247bf3
description: Deploy your Tableau Next workspaces, visualizations, and dashboards to your target home org with a data kit. Data 360 semantic models, the primary data source for Tableau Next assets, must be deployed to target home orgs using data kits.
products:
  - Tableau Next
release: "264"
---
# Deploy Tableau Next Assets in a Data Kit

Deploy your Tableau Next workspaces, visualizations, and dashboards to your target home org with a data kit. Data 360 semantic models, the primary data source for Tableau Next assets, must be deployed to target home orgs using data kits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11507e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 ">To create and edit Tableau Next assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 ">To create, edit, or upload outbound change sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 ">Create and Upload Change Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 ">To deploy inbound change sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 ">Deploy Change Sets AND Modify Metadata Through Metadata API Functions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 ">To create and deploy data kits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11507e54 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note If you’re working in a preview sandbox, ensure that your sandbox org is on the same release version as your target org (production or non-preview sandbox) before creating the data kit. You can’t deploy data kits containing Tableau Next assets from preview sandboxes on a higher major release version to an org on a lower major release version.

## Create Your Data Kit

1. In your sandbox org, go to Data Cloud Setup.
2. Under Developer Tools, click **Data Kits**.
3. Click **New**.
4. For Data Kit Type, **DevOps**.
5. Select your data space and name the data kit.
6. Add Tableau Next assets using Visualizations, Dashboards, and Workspaces in the Data Kit Contents list
    
    ![Tableau Next assets in the Data Kit contents list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_deploy_tn_assets_in_datakit.png)
    
    When you select a visualization or dashboard, the corresponding workspace is automatically added to the data kit.
7. Add any other assets, like semantic models or other Data 360 objects.
8. Review the Publishing Sequence.
    
    You must ensure your assets reflect the following sequence, at a minimum:
    
    - Semantic Models
    - Workspaces
    - Visualizations
    - Dashboards
    
    This is due to the dependency sequencing for data kits. Visualizations have dependencies on semantic models and workspaces, and dashboards have dependencies on visualizations. The default sequence is based on each asset's creation date, which may not suitable in all cases. For more information, see [Create and Publish a Standard Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_bundle_package_kits.htm&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_important.png)
    
    Important If you don't review and update the publishing sequence, data kit deployment will fail.
9. Save the data kit.

## Create a Change Set for Your Data Kit

1. From Setup, enter Outbound Change Sets in the Quick Find box, then select **Outbound Change Sets**.
2. To create a change set, click **New**.
3. To add components, click **Add**.
4. Select the **Data Package Kit Definition** component type.
5. Select your data kit and click **Add to Change Set**.
6. Click **View/Add Dependencies** to add dependent components.
    
    Dependent components rely on the existence of other components. Unless you’re certain that the dependent components exist in every org this change set will be deployed to, add dependent components to the change set.

## Deploy Your Change Set to Your Target Org

1. Upload your change set to the target org that you want to send the change set to.
2. In the target org, from Setup, enter Inbound Change Sets in the Quick Find box, then select **Inbound Change Sets**.
3. Find your change set and click **Deploy**.
    
    Deploying installs the data kit in your target org.

## Deploy Your Data Kit in Your Target Org

1. In your sandbox org, go to Data Cloud Setup.
2. Under Developer Tools, click **Data Kits**.
3. Select your data kit and click Data Kit Deploy.
    
    The deployment installs all assets included in the data kit.

#### See Also

- [Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_package_kits.htm&language=en_US)