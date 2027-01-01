---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab4896a99cc4d065da03178aa77fe2b822b7df7b78380ea6025ab825d447479e
title: Set Up Tableau Next Analytics Dashboards for Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_tableau_set_up_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_tableau_set_up_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee45ef49e72d95e39302bae8684a3335587077e61e90e7f0997fa476871ddf07
description: Install Referral Marketing dashboards to provide your marketing managers with actionable insights into your referral programs.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Tableau Next Analytics Dashboards for Referral Marketing

Install Referral Marketing dashboards to provide your marketing managers with actionable insights into your referral programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22216e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22216e74 ">To install intelligent apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22216e74 ">Tableau Next Limited Consumer permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note

By default, Referral Marketing provides only the Tableau Next Limited Consumer license. To unlock other Tableau Next capabilities, you need to purchase additional Tableau Next licenses. For more information, contact your Salesforce account executive.

1. [Verify that Data 360 is turned on](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
2. [Install the C360 Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_c360sdm_setup_task.htm&type=5&language=en_US).
3. [Deploy the Referral Marketing data kit](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&type=5&language=en_US).
    
    Referral Marketing data kit is available by default. So, you don't need to create a data kit.
    
    The data kit deployment adds data model objects (DMOs) and data streams for Referral Marketing to Data Cloud.
4. Install the Referral Analytics intelligent app.
    
    1. From Setup, enter Templated Apps in the Quick Find box, and then select **Templates**.
    2. Click ![Show actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/dropdown_icon.png)corresponding to Referral Analytics, and then click **Create App**.
    3. If necessary, change the name and logging level.
        
        See [Use App Templates](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_use.htm&type=5&language=en_US).
    4. Click **Create**.
        
        The app installation adds the Referral Workspace to your org. The workspace comprises semantic models, visualizations, and dashboards.
    
    See [Monitor and Troubleshoot Templated App Installations](https://help.salesforce.com/s/articleView?id=analytics.bi_monitor_app_install.htm&type=5&language=en_US).
5. Assign the Tableau Next Limited Consumer permission set to your users who view Tableau Next dashboards.
    
    To learn about the Tableau Next Limited Consumer license and the capabilities it provides, see [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US).
6. [Set up data access for your marketing managers](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&type=5&language=en_US).
7. [Add the dashboards to Lightning pages](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_dashboard.htm&type=5&language=en_US).