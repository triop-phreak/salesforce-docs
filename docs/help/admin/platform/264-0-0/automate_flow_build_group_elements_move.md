---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6ab994a17fec13e2e4fc2766ede694c6651c24eb0a6c9dc58ed7bb37ce7dd90
title: Move an Element to a Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_group_elements_move.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_group_elements_move.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad621807d879e83fb57fcb3eb7d7f252461add70ab838381c8985340ee51fbaf
description: Move an existing element into a group, even if it's already in a different group.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Move an Element to a Group

Move an existing element into a group, even if it's already in a different group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d341756e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d341756e62 ">To create and manage flow element groups : </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d341756e62 ">Manage Flow </td>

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
3. If the target group is collapsed, expand it so that you can select a location inside it.
4. If the element is in a group that's collapsed, expand it so that you can select a location inside it.
5. On the element card of the element you want to move, click ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png) on the element card, and then select **Cut Element**.
6. Select the location inside the group where you want to place the element and click the clipboard.
    
    The element moves into the group that you selected and connects to the surrounding elements on the path. If the element was already in a different group, it's removed from that group.
7. Save your flow.

#### See Also

- [Move Elements in Auto-Layout](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_autolayout_move.htm&release=264.0.0&type=5 "Relocate elements within your flow to reorganize the flow logic and improve readability.")