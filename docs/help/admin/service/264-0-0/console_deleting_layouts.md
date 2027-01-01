---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 395c505630ef5868540367142d00c75b031f3541b53131ecdc4b3e5f0e66d048
title: Delete Agent Console Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_deleting_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_deleting_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 160cb7496fc6cbb19b5642f5cf6cdeef68142a714c80b76286c40b7090b9be03
description: When you no longer need it, delete the agent console layout.
products:
  - Service Cloud
release: "264"
---
# Delete Agent Console Layouts

When you no longer need it, delete the agent console layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40716e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40716e56 ">To delete Agent console layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40716e56 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To delete a layout for the Agent console:

1. From Setup, enter Console Layouts in the Quick Find box, then select **Console Layouts**.
2. Click **Del** next to the console layout name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note You cannot delete a [console layout that is assigned to a profile](https://help.salesforce.com/s/articleView?id=service.console_assigning_layouts.htm&type=5&language=en_US). You must first reassign the profile to another console layout or no console layout.

#### See Also

- [Manage Console Layouts for the Agent Console](https://help.salesforce.com/s/articleView?id=service.console_manage_layouts.htm&release=264.0.0&type=5 "Console layouts define what objects are available to users in the Agent console's list view frame. For example, if you want users to see list views of cases and contacts in the console, then you add both cases and contacts to a console layout, and then assign that console layout to the appropriate user profiles. A user can only view objects in the console's list view frame if those objects are added to the console layout to which their profile is assigned.")