---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 325eaaa1f764460cc82393bede31e200b49d17b56f3353e9821f6ed3f4d51ef2
title: Create Command Center for Service V2 Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_ccv2_create_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_ccv2_create_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 881e2dde532656c200c5a086d43f6a3eda27ffa0f9a7a58acbfb0827e76ec5d9
description: Use the Command Center page type to build custom supervisor workspaces in Lightning App Builder.
products:
  - Service Cloud
release: "264"
---
# Create Command Center for Service V2 Pages

Use the Command Center page type to build custom supervisor workspaces in Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="User Permissions Needed">
        <caption>User Permissions Needed</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To customize Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Customize Application</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To access Command Center for Service V2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Command Center for Service</p>
              <p style="margin-bottom:0;">Access Command Center
                for Service V2</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, verify that your organization has Enhanced Omni-Channel and Command Center for Service V2 enabled, and that users have the Access Command Center for Service V2 permission assigned.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note You can only create a Command Center page for a tab that already exists in an app. Before creating the page, ensure the Command Center for Service V2 navigation item is added to your Service Console or target application.

1. From Setup, enter **Lightning App Builder** in the Quick Find box, then select **Lightning App Builder**.
2. Click **New**.
3. Select **Command Center** as the page type, then click **Next**.
4. Enter a label and name for your page, select **Command Center for Service V2** as the page to overwrite for selections made during the activation step, then click **Next**.
5. Choose a layout template for your page, then click **Finish**.
6. From the components list in the left panel, locate the Omni-Channel components.
7. Drag Omni-Channel components and any other components you want onto the page. For details, see [Get to Know Omni-Channel Lightning App Builder Components](https://help.salesforce.com/s/articleView?id=service.omnichannel_get_to_know_components.htm&language=en_US).
8. Click **Save**, and then click **Activation**.
9. Select the appropriate activation options:
    
    - **App**: Assign the page to your Service Console or target application
    - **Assign to:**Select **Org Default**, **App Default**, or assign to specific profiles or Public Groups.
10. Click **Save**, then close Lightning App Builder.

- **[Set Up the Command Center for Service V2 Template](https://help.salesforce.com/s/articleView?id=service.omnichannel_cc_setup_v2.htm&release=264.0.0&type=5)**  
    Configure custom flexipages for Command Center for Service V2 using Lightning App Builder.
- **[Assign a New Page to the Command Center for Service V2 Navigation Option](https://help.salesforce.com/s/articleView?id=service.omnichannel_ccfsv2_assign_new_page.htm&release=264.0.0&type=5)**  
    Assign a custom Command Center page to be shown when users open the Command Center for Service V2 navigation option. Activate the page for the appropriate org, app, profiles, or groups, and give the profiles access to the navigation item.