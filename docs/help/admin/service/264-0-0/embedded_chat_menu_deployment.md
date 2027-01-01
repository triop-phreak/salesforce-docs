---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37bac97b7f66e8261af458ed0ff7f925f2def004d8aef595e53cc3835239c65a
title: Create a Channel Menu Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/embedded_chat_menu_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.embedded_chat_menu_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 115bcc5a7ab142acb1c0b105a7caad91c55f23145c13bd300abc3cde5069b746
description: To add a menu of contact channels to your website or Experience Cloud site, start by creating a channel menu deployment in Setup. After you create your menu deployment, you can add items to the menu and customize its branding.
products:
  - Service Cloud
release: "264"
---
# Create a Channel Menu Deployment

To add a menu of contact channels to your website or Experience Cloud site, start by creating a channel menu deployment in Setup. After you create your menu deployment, you can add items to the menu and customize its branding.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important

Channel Menu code snippets created before August 8, 2025 use legacy infrastructure that’s in maintenance mode and scheduled for retirement on July 1, 2026. If you’re using a code snippet generated before August 8, 2025, we recommend updating it to avoid future disruptions. Generate a new snippet from the Get Code section under the deployment settings for your existing Channel Menu deployment and update your webpage. Learn more in [help](https://help.salesforce.com/s/articleView?id=service.embedded_menu_code_snippet.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.embedded_menu_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120147e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120147e71 ">To set up a channel menu:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120147e71 ">Customize Application AND Modify Metadata</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120147e71 ">To create and edit Salesforce sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120147e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120147e71 ">To edit public access settings for Salesforce sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120147e71 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Channel Menu in the Quick Find box and select **Channel Menu**.
2. Click **New Deployment**.
    
    ![Channel menu deployments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/channel_tools/channel_menu_deployment.png)
3. Give the menu deployment a name that is easy to remember (spaces are OK). Customers can’t see this name on your site.
4. Add your API name without spaces.
5. Set the site endpoint.
6. Enable guest access to the Support API for the site you use for the channel menu.
    1. From Setup, enter Sites in the Quick Find box and select **Sites**.
    2. Click your site, then click **Edit**.
    3. Select **Guest Access to the Support API**. Move the quick actions associated with your deployment from Available Quick Actions to Selected Quick Actions. Then, click **Save**.