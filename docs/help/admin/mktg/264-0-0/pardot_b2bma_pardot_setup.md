---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f20487a9a418f5fdc75be5f79faf66264cb316531a349b5df5c602e5f3470fa9
title: Create a B2B Marketing Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_pardot_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_pardot_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4007bc211f16916e55025239b4632289c060c174cd44210f0a6b253138b8f0af
description: To create a B2B Marketing Analytics app in your org, navigate to Analytics Studio and answer the setup questions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a B2B Marketing Analytics App

To create a B2B Marketing Analytics app in your org, navigate to Analytics Studio and answer the setup questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37628e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37628e38 ">To create a B2B Marketing Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37628e38 ">Manage CRM Analytics Templated Apps AND Create B2B Marketing Analytics Apps OR B2B
              Marketing Analytics permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37628e38 ">To use B2B Marketing Analytics</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37628e38 ">Use CRM Analytics AND Create B2B Marketing Analytics Apps OR B2B Marketing Analytics
              permission set</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, from the App Launcher (![App launcher icon image shows 9 dots in a 3x3 pattern](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/resources-global/_corporate/images/app_launcher_icon.png)), find and open **Analytics Studio**.
2. Click **Create** and select **App**.
3. Click **Start from Template** and then select **B2B Marketing Analytics**.
    
    The app called B2B Marketing Analytics Legacy is no longer supported. Click through to the Details page, and verify that Version 2.0 appears in the sidebar.
    
    ![The B2B Marketing Analytics modal shows "Version 2.0" highlighted on the left sidebar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_b2bma_version_pane_2.png)
4. Click **Next** and continue through setup.
5. Click **Done**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note During the setup process, choose whether to include optional dashboards and datasets.

The setup process continues in the background. To see the status of your app, navigate to **Settings** | **Data Manager** | **Dataflow View** in Analytics Studio.