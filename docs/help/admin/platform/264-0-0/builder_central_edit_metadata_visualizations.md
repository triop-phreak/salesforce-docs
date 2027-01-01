---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 618becf008907040cfdf456885bb14b423743bf722474649e111ed4892cf20c6
title: Edit Metadata Through Visualizations in Builder Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_edit_metadata_visualizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_edit_metadata_visualizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaa4cde2a7395c0885b621a814c8bc532a6b230707b9e482ee05ccf5e573a596
description: In Builder Central, when you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements in the visualization and ask the agent to edit or explain them. For example, ask the agent to rename it or ask what a field is used for.
products:
  - Platform
release: "264"
---
# Edit Metadata Through Visualizations in Builder Central

In Builder Central, when you visualize metadata such as a data model, an agent, a flow, or a permission set, you can select one or more elements in the visualization and ask the agent to edit or explain them. For example, ask the agent to rename it or ask what a field is used for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1873e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1873e76 ">To turn on Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1873e76 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1873e76 ">To build apps in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1873e76 ">Access Builder Central</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1873e76 ">To assign the Access Builder Central permission to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1873e76 ">Assign Permission Sets, or Manage Users</td>

          </tr>
        </tbody>
      </table>

When you ask for an edit, the agent updates both the metadata and its visualization based on the context and your requested changes. The agent also identifies impacted dependencies across the project and updates related metadata as needed. This reduces the effort to trace and update dependencies manually and helps prevent deployment failures caused by missed dependencies.

1. Open Builder Central and open the project that contains the metadata you want to edit.
    
    ![On the Builder Central home page, Customer Portal Assistant is highlighted in Chat History (1).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/builder_central_edit_viz_open_project.png)
2. In the Explorer panel, expand the metadata category and select the item you want to open.
    
    For example, expand Agents and select Customer Portal Assistant. Its visualization opens on the design canvas, showing its structure.
3. In the top-right corner of the canvas, click **Edit**, and then click the element that you want to ask about or edit. To select multiple elements, you have two options:
    
    - Click each additional element to add it to the selection.
    - Click and drag to draw a selection box around the elements you want to select.
    
    Each selected element appears as a chip in the input box on the canvas. The title of the input box shows the number of selected elements, for example, Agentforce (2). To move the input box out of the way of what you want to review or select, use the drag handle next to the close button.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_note.png)
    
    Note If you select the wrong element, click the X on its chip in the input box to remove it from the selection.
    
    ![Customer Portal Assistant is selected under Agents in the Explorer (2). Its visualization is open on the canvas, with Edit highlighted in the top-right corner (3).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/builder_central_edit_viz_select_to_edit.png)
4. In the Describe your changes... text box, enter your question or instruction in plain language.
    
    For example, What is this field used for? or Rename the API to CSS.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_note.png)
    
    Note When you ask the agent to rename a field, for example, Rename this field to Contact Email, it typically changes the field's label. Sometimes, the visualization shows the API name instead. To change the API name, ask the agent to rename the API name, for example, Rename the API name to Contact\_Email.
5. Click **Send**.
    
    Your instruction and the selected elements appear in the Agentforce chat panel. The agent checks for upstream and downstream dependencies that the change affects and asks for your confirmation. After you confirm, it updates the metadata and reports what changed.
    
    ![The Agentforce input box shows one selected element and the instruction "Rename to CSS" (4). Send is highlighted at the bottom of the box (5).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/builder_central_edit_viz_send_to_agent.png)
6. Review the updated canvas to confirm the change was applied.
    
    For example, the agent card now shows the new name consistently across the card and any connected nodes. You can continue refining the result with more prompts as needed.

#### See Also

- [Build an App: The Lifecycle](https://help.salesforce.com/s/articleView?id=platform.builder_central_app_lifecycle.htm&release=264.0.0&type=5 "Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.")
- [Build an App or Agent in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_build_first_app.htm&release=264.0.0&type=5 "Here's the fastest way to see how Builder Central works. Follow these steps to build, preview, test, and deploy your first app or agent.")
- [Refine and Edit Your Builder Central App](https://help.salesforce.com/s/articleView?id=platform.builder_central_refine_edit_app.htm&release=264.0.0&type=5 "After the agent creates your app, you can refine it in Builder Central without starting over. Describe the changes that you want in the chat or use the visual editing features to adjust elements directly on the design canvas.")