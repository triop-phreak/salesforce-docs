---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7c7fc97f5e44e03163811b5e44787a5ec3e0fdf803d78757743905c552c7711
title: Set Up Tableau Next Analytics Dashboards for Real-Time Offer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/rtom_tableau_next_set_up_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.rtom_tableau_next_set_up_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e4d4c28bc9fb1513cd26f6843cd00af9d5f474e69b7871d78300ce5b9e82a2e
description: Set up Real-Time Offer Management Analytics dashboards to provide your marketing managers with actionable insights into your promotions and offers.
products:
  - Marketing
release: "264"
---
# Set Up Tableau Next Analytics Dashboards for Real-Time Offer Management

Set up Real-Time Offer Management Analytics dashboards to provide your marketing managers with actionable insights into your promotions and offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management, Data 360, and Tableau Next</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16582e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16582e65 ">To install intelligent apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16582e65 ">Tableau Next Limited Consumer permission set</td>
          </tr>
        </tbody>
      </table>

1. [Verify that Data 360 is turned on](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. [Install the C360 Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_c360sdm_setup_task.htm&language=en_US).
3. Deploy the Global Promotions Management (GPM) data kit. See [Set Up Data Cloud for Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_data_cloud_kit_components.htm&release=264.0.0&type=5 "Install the Global Promotions Management data stream bundle to send data from Global Promotions Management objects to Data Cloud.").
    
    You can also deploy the GPM data kit as part of the guided setup in Salesforce Go. See [Set Up Real-Time Offer Management with Salesforce Go](https://help.salesforce.com/s/articleView?id=mktg.rtom_salesforce_go.htm&release=264.0.0&type=5 "Salesforce Go provides preconfigured feature sets and features to quickly configure Real-Time Offer Management capabilities, including Data Cloud, permission sets, and Offer Treatment metadata.").
    
    The data kit deployment adds data model objects (DMOs) and data streams for Global Promotions Management and Offer Management to Data 360.
4. Install the RTOM Analytics intelligent app.
    1. From Setup, enter Templated Apps in the Quick Find box, and then select **Templates**.
    2. Search for and select the **Offer Analytics** template.
    3. Click **Create App**. See [Use App Templates](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_use.htm&language=en_US).
5. Assign the Tableau Next Limited Consumer permission set to your users who view Tableau Next dashboards.
    
    To learn about the Tableau Next Limited Consumer license and the capabilities it provides, see [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US).
6. [Set up data access for your marketing managers](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&language=en_US).
7. Add the Real-Time Offer Management Dashboard to the Promotion Lightning page.