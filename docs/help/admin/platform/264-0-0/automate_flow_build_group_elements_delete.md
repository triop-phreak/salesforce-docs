---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3917551dd2e795ee10c587a8a406356dfdacadacd758adae66296391d3699992
title: Delete a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_group_elements_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 730835f8eee5fcb1f88529995567400749f0eacee5e32a1c74194acb7bafef48
description: Remove a group from your flow, either deleting its elements along with it or keeping them on the path.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Delete a Group

Remove a group from your flow, either deleting its elements along with it or keeping them on the path.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d316457e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d316457e62 ">To create and manage flow element groups : </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d316457e62 ">Manage Flow </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click an existing flow to open it, or create a flow by clicking **New** or **New Flow.**
3. On the group card of the group you want to delete, click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png), and then select **Delete Group**.
4. Select what to delete.
    - To delete the group and all elements inside it, select **Everything (Container + Elements)**. The group and its elements are removed from the flow, and the surrounding elements reconnect on the path.
    - To delete only the group and keep the elements inside it, select **Container Only** or **Ungroup**. The group is removed, but its elements stay on the path.
5. Click **Delete Group** to confirm, or **Cancel** to keep the group.
6. Save your flow.

#### See Also

- [Delete Elements in Auto-Layout](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_autolayout_delete.htm&release=264.0.0&type=5 "Remove elements from your flow when they're no longer needed in your automation.")