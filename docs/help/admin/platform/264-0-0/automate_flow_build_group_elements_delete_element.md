---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a41e5ae71cbe13a663ce3234b75afdbe70fbadc77df1839b532ccb7b617ce175
title: Delete an Element from a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_group_elements_delete_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_delete_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4e81a1003f8c13714a4380663ff4ce6246754b1a66c7a2e4a0fdab2dc4b25cf
description: Delete an element that a group no longer needs, without deleting the rest of your flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Delete an Element from a Group

Delete an element that a group no longer needs, without deleting the rest of your flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d42806e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42806e61 ">To create and manage flow element groups : </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42806e61 ">Manage Flow </td>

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
3. If the target group is collapsed, expand it so that you can see the elements inside it.
4. On the element card for the element you want to delete, click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png), and then select **Delete Element**.
    
    The element disappears from the group, and the surrounding elements reconnect on the path.
5. Save your flow.

#### See Also

- [Delete Elements in Auto-Layout](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_autolayout_delete.htm&release=264.0.0&type=5 "Remove elements from your flow when they're no longer needed in your automation.")