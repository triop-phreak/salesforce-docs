---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2da5c3dec2c8c50a758ea305e371ec4ffc28c3b8adf21d4fc3e07de0fb615714
title: Set Up a Progress Indicator for Your Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_stages_visual.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_visual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0070b24d9cdcf28017c22f2c6d52d502a1d0ebad5b521414522f7a08e4e9a76b
description: Progress indicators show users where they are in flows. Use the standard progress indicator for a quick setup, or build a custom component for a tailored experience. To get started, turn on the progress indicator for a screen flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Set Up a Progress Indicator for Your Flow

Progress indicators show users where they are in flows. Use the standard progress indicator for a quick setup, or build a custom component for a tailored experience. To get started, turn on the progress indicator for a screen flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d266827e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d266827e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d266827e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Progress indicators require Lightning runtime.

## Set Up the Standard Progress Indicator

Set up the standard progress indicator to show a user what stage they’re in while running a screen flow.

The standard progress indicator is enabled by default for new flows. For flows created before Spring ’25, the standard progress indicator isn’t enabled by default.

1. In a screen flow in Flow Builder, open the flow’s version properties by clicking ![Flow properties panel gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_flow_properties_panel_gear.png).
2. Expand the Advanced section.
3. Select **Show a progress indicator on screen elements**.
4. Select the progress indicator type.
    
    A preview shows you what the selected progress indicator type looks like.
5. Click **Done**.

![The flow version properties panel open with the advanced section expanded and the progress indicator area highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_progress_indicator_enable.png)

## Using a Custom Progress Indicator

If you want functionality or a design that’s different from the standard progress indicator, use a custom progress indicator component. You can create a Lightning Web Component (LWC) and place that LWC on each screen. Or you can put your progress indicator in a custom component that wraps around the flow using the lightning-flow LWC

### Considerations

- When you map a stage to a screen component attribute, the flow passes the stage’s label into the attribute.
- The `onstatuschange` attribute in a standard `lightning-flow` component returns the names and labels for the flow’s active stages and current stage.

For the next step in the stage and progress indicator set up process, see [Control Which Stages Show in Your Progress Indicator](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_update.htm&release=264.0.0&type=5 "After you set up your flow's progress indicator, configure how stages appear as users move through the flow. Show the same stages throughout, add or remove stages based on the path the flow takes, or update the highlighted current stage between screens.")

#### See Also

- [Control Which Stages Show in Your Progress Indicator](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_update.htm&release=264.0.0&type=5 "After you set up your flow's progress indicator, configure how stages appear as users move through the flow. Show the same stages throughout, add or remove stages based on the path the flow takes, or update the highlighted current stage between screens.")
- [Show Screen Flow Stages in a Progress Indicator Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_progress_indicator_stage_example.htm&release=264.0.0&type=5 "This example creates a custom progress indicator stage that guides users through a multi-step process. By creating clear stages and assigning them to screen elements, you can enhance user experience and ensure that users understand their progress and next steps.")
- [Flow Stage and Standard Progress Indicator Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_stages.htm&release=264.0.0&type=5 "Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.")
- [_Lightning Web Components Developer Guide_ : Progress Indicator](https://developer.salesforce.com/docs/component-library/bundle/lightning-progress-indicator/example)