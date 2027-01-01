---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a69e563596e0e89c80525859840c7bb7a1606a37d58bfb8974ca382f1036bc85
title: Assign Layouts for the Agent Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_assigning_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_assigning_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a912ba5689645fb9175b739ed4cfa2e85de52f13f987a823041ba7f8b6ba1169
description: After you create console layouts, assign which layouts users see in the Agent console on the console tab. A user’s profile determines which console layout is seen.
products:
  - Service Cloud
release: "264"
---
# Assign Layouts for the Agent Console

After you create console layouts, assign which layouts users see in the Agent console on the console tab. A user’s profile determines which console layout is seen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34183e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34183e56 ">To assign console layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34183e56 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To assign console layouts:

1. From Setup, enter Console Layouts in the Quick Find box, then select **Console Layouts**.
2. Click **Console Layout Assignment**.
3. Select a console layout to assign to a profile via the dropdown list.
4. Select the Console tab visibility settings for a profile via the dropdown list. You can only select Console tab visibility settings for profiles assigned to a console layout.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Enterprise, Unlimited, Performance, and Developer Edition users with the Customize Application permission can assign a console layout to a profile via the profile detail page. From Setup, enter Profiles in the Quick Find box, then select **Profiles**, select a profile name, then click **Edit** in the Console Settings section.

#### See Also

- [Manage Console Layouts for the Agent Console](https://help.salesforce.com/s/articleView?id=service.console_manage_layouts.htm&release=264.0.0&type=5 "Console layouts define what objects are available to users in the Agent console's list view frame. For example, if you want users to see list views of cases and contacts in the console, then you add both cases and contacts to a console layout, and then assign that console layout to the appropriate user profiles. A user can only view objects in the console's list view frame if those objects are added to the console layout to which their profile is assigned.")