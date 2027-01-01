---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d848c46807485789107064b086619a6dff0e1a8712726fb93ea3c272c067a93
title: Hide GoTo Actions on the Desktop Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_hide_goto_desktop.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_hide_goto_desktop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be00ce0be8f02cd7f2a571e221b7227ac092de3edfd09c11886ff0f7d9c46bbd
description: Add a visibility filter to prevent GoTo actions from appearing on the desktop site so the actions are available only in the mobile app where they are supported.
products:
  - Life Sciences
release: "264"
---
# Hide GoTo Actions on the Desktop Site

Add a visibility filter to prevent GoTo actions from appearing on the desktop site so the actions are available only in the mobile app where they are supported.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89145e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89145e66 ">To edit Lightning Record Pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89145e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Object Manager**, select **Visit**, click **Lightning Record Pages**, select the Lightning page you want to update, and select **Edit**.
2. Select the **Highlight Panel** component.
3. In the right-side menu, add a GoTo action or select an existing one, and then select **\+ Add Filter**.
4. Set the filter criteria.
    
    - **Filter Type**: Select **Device**.
    - **Field**: Select **Form Factor**.
    - **Operator**: Select **Not Equal**.
    - **Value**: Select **Desktop**.
5. Save your changes.

#### See Also

- [GoTo Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_goto_actions.htm&release=264.0.0&type=5 "GoTo actions take users from a visit record page or list view to a specific section of Visit Engagement to complete tasks without scrolling.")