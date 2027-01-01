---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa51d6d0292f08983625765f3bea7b270d963dda1d544e68fbe386f7d97ef2e3
title: Flow Builder Tour
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b924398fe80dcf4686e98500b3f6d36bcb1f7d1f0b560655cff605581bca9172
description: Use Flow Builder to build, test, and manage flows. Learn what each area of the interface does so that you can find the tools you need.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Builder Tour

Use Flow Builder to build, test, and manage flows. Learn what each area of the interface does so that you can find the tools you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d258050e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d258050e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258050e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

![Flow Builder with numbered callouts: 1 Button Bar, 2 Toolbox, 3 Canvas, 4 Start element, 5 Elements, 6 Zoom Button Bar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_tour_244.png)

## Button Bar (1)

Manage a flow as you build it.

**Edit**

- To copy multiple elements in auto-layout, click **Select Elements**, and then click ![the Select Element node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_select_element_icon.png) on each element that you want to select. To copy all selected elements to the clipboard, click ![the Copy Elements button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_clipboard_icon.png). To paste the elements you copied, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png), and then select **Paste Elements**. The Paste Elements option displays the number of elements that you copied. For example, Paste 3 Elements.
- To duplicate an element in free-form, select the element and click ![duplicate icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_duplicate_icon.png).
- To undo a change to your flow, click ![undo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_undo_icon.png). To redo a change, click ![redo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_redo_icon.png).

**View**

- To show or hide the Toolbox in auto-layout, click ![toggle left panel icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_toggle_left_panel_icon.png).
- To access the flow version's properties, such as context and API version, click ![the View Properties button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_properties.png).
- Select **Auto-Layout** or **Free-Form**. Auto-Layout is the default for all new flows.
- If the flow has warnings or errors, the Show Warnings icon (![The Show Warnings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_warning_icon.png)) or the Show Errors icon (![The Show Errors icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_error_icon.png)) appears. To see details, click the icon.

**Test and run**

- To run the most recent save of the flow version that's open, click **Run**. Next to **Run**, you can see the version's active or inactive status and when it was last saved.
- To [test](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5 "Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.") the flow that's open, click **View Tests**, and then click **Create**. Set test parameters and assertions.
- To [debug](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&release=264.0.0&type=5 "For flows that don't use Test Mode, use the Debug option to test or troubleshoot the flow. Review step-by-step details of how the flow runs and the path it takes.") the most recent save of the flow version that's open, click **Debug**. Define values for input variables, roll back changes so debugging doesn't impact data, view debug details about how the flow runs, and use those details to troubleshoot errors.

**Publish and save**

- To [make the current flow version available](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&release=264.0.0&type=5 "You can activate or deactivate a flow from the Automation app Flows tab or the Flow Builder canvas.") to your users, click **Activate**. Only one version of each flow can be active at a time.
- To save your flow, click **Save**, or to save it as a new version or a new flow, click **Save As**. When you save, you can also add or remove [flow tags](https://help.salesforce.com/s/articleView?id=platform.automate_ala_add_flow_tags.htm&release=264.0.0&type=5).
- To choose which messaging and audience-selection assets to duplicate or link when you save an audience flow as a copy, see [Audience Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_audience.htm&release=264.0.0&type=5 "An audience flow runs on a schedule and sends messages to a specified audience. Select a data source—segment, list, record, or campaign—when you create the flow.").
- To [view a timeline of saves](https://help.salesforce.com/s/articleView?id=platform.flow_edit_history.htm&release=264.0.0&type=5 "Review a history of saves for the current flow version and restore the flow to an earlier save. Each time you save a flow, a save instance is added to the version edit history. Save instances show the date, the user who saved the flow, and a summary of elements added, edited, or deleted.") for the current flow version, click ![Edit History icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_edit_history_icon.png). Select a save instance to preview it, see what changed, or restore it as a new version or flow.

## Toolbox (2)

View and add resources.

- To create [resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&release=264.0.0&type=5 "Each resource represents a value that you can reference throughout the flow."), or to view a list of all elements and resources and their details, use the **Manager** tab.
- To view resource and element details, such as type, outputs, usage, and incoming Go To connections, click ![details chevron right](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png) for the resource or element.
- [To add elements in free-form](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_freeform.htm&release=264.0.0&type=5 "Create a flow with a drag-and-drop interface that allows you to place elements anywhere."), use the **Elements** tab.

## Canvas (3)

Build a flow on the canvas. As you add elements to the canvas, you can see a diagram of your flow.

## Start Element (4)

The Start element represents the start of a flow. The flow runs the elements in order following the Start element. In Record-Triggered flows and Schedule-Triggered flows, configure the Start element to indicate when you want the flow to start running.

## Elements (5)

Elements are the building blocks of a flow.

- To add [elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.") in auto-layout, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png) where you want the element and select an element from the menu, such as **Create Records** or **Update Records**.
- To see an element's description in an element menu in auto-layout, hover over ![The tooltip icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_tooltip_icon.png).
- To edit or see options for an element, click the element.
- To see an element's user-provided description on the canvas in auto-layout, hover over ![Element description](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_element_description_icon.png) next to the element.
- To collapse or expand the branching paths of an element, click ![Chevron down](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_chevron_down.png) or ![Chevron right](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_chevron_right.png) next to the element's name.

## Zoom Button Bar (6)

Use this button bar to zoom in and out of a flow.

#### See Also

- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")
- [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&release=264.0.0&type=5 "Each resource represents a value that you can reference throughout the flow.")
- [Browser Requirements](https://help.salesforce.com/s/articleView?id=platform.automate_browsers.htm&release=264.0.0&type=5 "Our automation tools support these web browsers.")
- [Flow Builder Keyboard Shortcuts](https://help.salesforce.com/s/articleView?id=platform.flow_builder_keyboard_shortcuts.htm&release=264.0.0&type=5 "Use these handy keyboard shortcuts for macOS and Windows to quickly navigate flows and edit elements on the canvas.")