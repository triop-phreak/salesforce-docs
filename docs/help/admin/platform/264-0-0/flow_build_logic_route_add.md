---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38fcd47d330ee3cc220ad03609fb87c660e890fb077122bd543bd541b23d24e2
title: Move and Connect Elements to Change a Flow Route
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_logic_route_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_route_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99ae0dce9d61ebfa9f460d09f612ca5c74a2370efa0eec02dd17d43aeede4908
description: Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Move and Connect Elements to Change a Flow Route

Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d148117e66">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148117e66 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148117e66 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

## Route a Flow in Auto-Layout

In auto-layout, Flow Builder automatically creates connectors when an element is added, and it removes connectors when an element is deleted. Place elements in the desired order, and move them to change the order of execution.

### Move a Single Element in Auto-Layout

You can’t directly move elements in auto-layout. So, to change a single element’s location, cut the element, and then paste it to its new location.

1. Click the element that you want to move.
2. Select **Cut Element**.
3. Where you want to place the element, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png), and then click ![paste](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_paste_icon.png) to paste.

When cutting a Decision or Wait element, you can leave the elements from an outcome or configuration path on the canvas after cutting. To keep elements from a path on the canvas, select the path in the cut element panel. To cut a Decision or Wait element and all of its paths, select **None, cut all paths.** from the cut element panel.

### Move Multiple Elements in Auto-Layout

To move multiple elements, select all the elements that you want to move, copy them, paste them to their new location, and then delete the original elements.

1. Click **Select Elements**.
2. Click ![the Select Element node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_select_element_icon.png) on each element that you want to move.
3. To copy the selected elements, click ![the Copy Elements button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_clipboard_icon.png).
4. Where you want to place the elements, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png).
5. Select **Paste Elements**.
6. For each copied element, click the element, and select **Delete Element**.

### Connect Nonconsecutive Elements in Auto-Layout

In Auto-Layout, elements on the canvas are spaced and connected automatically. To connect elements that aren’t automatically connected, use a Go To connector.

1. To change a connector to a Go To connector, directly after the element that you want to connect from, click ![../images/flow\_builder\_new\_plus\_sign\_icon.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png).
2. Click **Connect to element**.
3. Click ![the Select Element node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_select_element_icon.png) on the element that you want to connect to.

## Route a Flow in Free-Form

In free-form, you create and remove connectors that determine the order of execution for the elements on the canvas.

1. On the canvas, find the node at the bottom of the source element.
2. Drag the node onto the target element.
3. If prompted, select which decision outcome or wait configuration to assign to the path.

### Remove Connectors from a Flow in Free-Form

When you need to change the execution path of a flow in Free-Form layout, delete the connector and then add a new one.

1. In your flow, select the connector to delete.
    
    When you select a connector, its color changes from gray to blue.
2. Press the DELETE key.

If you delete a connector for a specific outcome of a Decision element, the outcome isn't deleted from the source element. However, if you delete an outcome from a Decision element, the outcome's connector is also deleted.

Wait for Conditions elements work similarly. If you delete a connector for a specific path of a Wait for Conditions element, the path isn't deleted from the source element. But if you delete a path from a Wait for Conditions element, the path's connector is also deleted.

#### See Also

- [Flow Element Connectors](https://help.salesforce.com/s/articleView?id=platform.flow_ref_connectors.htm&release=264.0.0&type=5 "A connector determines the path that a flow takes at run time.")
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&release=264.0.0&type=5 "Learn how fault paths customize what happens when a flow fails. Choose how to notify admins, guide users, and take a follow-up action.")