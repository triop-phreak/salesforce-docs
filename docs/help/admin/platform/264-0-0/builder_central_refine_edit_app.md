---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c2631dff6dd3492a87705b199b459fb6091ecb5f8e550990990bc2113f92b93
title: Refine and Edit Your Builder Central App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_refine_edit_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_refine_edit_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fc440c644e2d2ececcb3f7760c70a3667cc64bf354d80e38e08b043af47896b
description: After the agent creates your app, you can refine it in Builder Central without starting over. Describe the changes that you want in the chat or use the visual editing features to adjust elements directly on the design canvas.
products:
  - Platform
release: "264"
---
# Refine and Edit Your Builder Central App

After the agent creates your app, you can refine it in Builder Central without starting over. Describe the changes that you want in the chat or use the visual editing features to adjust elements directly on the design canvas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3993e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3993e76 ">To turn on Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3993e76 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3993e76 ">To build apps in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3993e76 ">Access Builder Central</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3993e76 ">To assign the Access Builder Central permission to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3993e76 ">Assign Permission Sets, or Manage Users</td>

          </tr>
        </tbody>
      </table>

When the agent finishes building your app, you can keep refining it in a few ways. Describe the change you want and let the agent apply it. Or, from the Design pane, fine-tune design features such as fonts and colors in the property panel. You can also edit your app through a metadata visualization. See [Edit Metadata Through Visualizations in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_edit_metadata_visualizations.htm&release=264.0.0&type=5 "In Builder Central, when you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements in the visualization and ask the agent to edit or explain them. For example, ask the agent to rename it or ask what a field is used for.").

1. Open Builder Central, and then open the app you want to refine.

Edit by describing changes to the Agent

1. In the chat, describe the change you want.
    
    The more specific you are, the closer the result is to what you have in mind. For example, enter Make the New Case header a bit smaller, and change the font to Tahoma. The agent applies the change to your app.

Edit directly in Design

1. In the Design panel, click **Edit**.
2. Select the element that you want to change, and then refine it in any of these ways. You can select an element on any page in the app to update it by using the visual editing features.
    
    - Adjust design details such as colors, fonts, spacing, and borders in the property panel (1).
    - Describe the change in the chat. When you select an element, the agent recognizes which element you selected and shows it in the chat (2), so you can tell the agent what to change.
    - Edit the text directly on the canvas. You can't edit dynamic text on the canvas, but you can ask the agent to change it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_note.png)
    
    Note If you change anything in the property panel, save your changes before you chat with the agent.
    
    ![The Login element is selected on the Customer Portal design canvas. Its text settings appear in the property panel (1), and the selected element appears in the chat (2).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/builder_central_refine_edit_design.png)
3. Save your changes.
    
    Saving keeps your changes in the app's draft. To make them live, publish your app.

#### See Also

- [Build an App: The Lifecycle](https://help.salesforce.com/s/articleView?id=platform.builder_central_app_lifecycle.htm&release=264.0.0&type=5 "Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.")
- [Build an App or Agent in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_build_first_app.htm&release=264.0.0&type=5 "Here's the fastest way to see how Builder Central works. Follow these steps to build, preview, test, and deploy your first app or agent.")
- [Edit Metadata Through Visualizations in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_edit_metadata_visualizations.htm&release=264.0.0&type=5 "In Builder Central, when you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements in the visualization and ask the agent to edit or explain them. For example, ask the agent to rename it or ask what a field is used for.")