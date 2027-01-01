---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6eb6766b5979e85857c55df04fafa6708e131a5246730336b939b13262d61e6
title: Set Up Tableau Next Analytics Dashboards for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tableau_next_set_up_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_set_up_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b5940452c5af2e97f6e5e0f2ec6dcb4bbf21dc24362e99c8950546dd26879ff
description: Install Loyalty Management dashboards to provide loyalty program managers with actionable insights for increasing memberships, retaining customers, and improving processes.
products:
  - Loyalty Management
release: "264"
---
# Set Up Tableau Next Analytics Dashboards for Loyalty Management

Install Loyalty Management dashboards to provide loyalty program managers with actionable insights for increasing memberships, retaining customers, and improving processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21180e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21180e72 ">To install intelligent apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21180e72 ">Tableau Next Limited Consumer</td>

          </tr>
        </tbody>
      </table>

1. [Make sure Data 360 is turned on](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
2. [Install the C360 Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_c360sdm_setup_task.htm&type=5&language=en_US).
3. [Deploy the data kit that matches your license](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&type=5&language=en_US). Here’s the list of available data kits.
    
    - Loyalty Management Starter
    - Loyalty Management Growth
    - Loyalty Management Advanced
    
    Loyalty Management data kits are available by default. So, you don’t need to create data kits.
    
    The data kit deployment adds data model objects (DMOs) and data streams for Loyalty Management to Data Cloud.
4. Install the Loyalty Promotions data kit. See [Loyalty Promotions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotions_data_kit.htm&release=264.0.0&type=5 "The Loyalty Promotions data kit consists of a set of data stream bundles that enable your company to send promotions data from Loyalty Management objects to Data Cloud. Along with the data stream bundles, the data kit consists of promotion-related data model objects (DMOs). The data kit also adds field mappings to data lake objects (DLOs) and associates the DLOs with their corresponding DMOs. Loyalty Management dashboards, such as Promotion Performance Dashboard, use these Data Cloud components as the data source.").
5. Install the Loyalty Analytics intelligent app.
    
    1. From Setup, enter Intelligent Apps in the Quick Find box, and then select **Templates**.
    2. Click ![Show actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png) corresponding to Loyalty Analytics, and then click **Create App**.
    3. If necessary, change the name and logging level.
    4. Click **Create**.
    
    The app installation adds the Loyalty Workspace to your org. The workspace comprises semantic models, visualizations, and dashboards.
6. Assign the Tableau Next Limited Consumer permission set to your users who view Tableau Next dashboards.
    
    To learn about the Tableau Next Limited Consumer license and the capabilities it provides, see [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US).
7. [Set up data access for loyalty program managers](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&type=5&language=en_US).
8. [Add the dashboards to Lightning pages](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_dashboard.htm&type=5&language=en_US).

By default Loyalty Management provides only the Tableau Next Limited Consumer license. To unlock other Tableau Next capabilities, you need to purchase additional Tableau Next licenses. For more information, contact your Salesforce account executive.