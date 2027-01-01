---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be2bbd4f1177f7d0af19f2ba3637914209557d65cf86fb7ddf57c15b328bc82c
title: Configure Provider Territory Fields Information on Account Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_address_configure_provider_territory_fields_on_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_provider_territory_fields_on_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bff7f9be24cd4f23431c7ca903b305d45c851c77766d6b1de98e9a8dc55d68f4
description: Help sales reps access and manage their assigned provider accounts in the context of the territories that the providers operate in. Customize the provider's account page to show territory-specific information in the account’s dashboard.
products:
  - Life Sciences
release: "264"
---
# Configure Provider Territory Fields Information on Account Pages

Help sales reps access and manage their assigned provider accounts in the context of the territories that the providers operate in. Customize the provider's account page to show territory-specific information in the account’s dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83256e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83256e68 ">To edit an account record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83256e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Accounts**.
2. Select the assigned account's record page.
3. Go to Setup, and then click **Edit Page**.
4. Select the account’s Dashboard tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If the tab isn't available, create a tab by selecting **Add Tab** on the right pane. You can select an existing tab label from the provided options or create a custom label.
5. From the left panel, select **Components**. Drag the Account Territory Fields component on to the Account Dashboard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can add the Territory Switcher utility item by editing an app from the App Manager. You can't edit the Life Sciences Commercial app because it is a part of the managed package. However, you can add the utility item to any other app.
6. Save your changes.