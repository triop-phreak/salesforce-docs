---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 403d45cd36a47660b6ac1eddcdb99e26b1031fcc7e2a85e92bbc90b854d425da
title: Edit a Flow with AI (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_evolve_flow_with_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_evolve_flow_with_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e7e6fec453cb7bb79ba6b4568b947faea8ede3ab13b56ad602ef556df500317
description: Edit your existing flows in the Flow AI Agent panel by describing the edits in natural language. You can add elements, update properties and conditions, and remove outdated components.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Edit a Flow with AI (Beta)

Edit your existing flows in the Flow AI Agent panel by describing the edits in natural language. You can add elements, update properties and conditions, and remove outdated components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Foundations or Agentforce 1 editions. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d228415e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228415e82 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228415e82 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

To use AI to edit flows, turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) and the Headless 360 MCP Server (Beta) in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Editing flows with AI in Flow Builder supports autolaunched, record-triggered, schedule-triggered, and screen flows.

AI can edit AI-generated flows, manually created flows, and previously saved flows, and it maintains context throughout your editing session.

## Request Flow Edits

Open your flow in Flow Builder and describe the edits you want AI to make.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click the flow that you want to edit to open it.
3. If the Flow AI Agent panel isn't visible, click **Ask** in the Flow Builder button bar. To get started quickly, click **Modify this flow**.
4. In the Flow AI Agent panel, describe the edits you want to make to your flow. Write clear, specific instructions about what you want to edit. For example:
    
    - "Add a decision element to check if the opportunity stage is Closed Won"
    - "Update the email template used in the Send Email action"
    - "Remove the loop element that processes inactive accounts"
    - "Modify this flow to show the user an overview of the updated contact record and ask for confirmation before updating the email address"
5. Review the implementation plan that AI shows in the Flow AI Agent panel.
    
    If AI needs more details, it asks follow-up questions in the panel, one at a time. Answer each question.
    
    - To apply the plan, click **Update Flow**.
    - To edit the plan, click **Edit Plan** and describe the edit. AI gives you a new plan to review.
    
    While AI works, the panel shows a processing indicator, and the canvas is locked. You can type your next request, but you can't send it until AI finishes. To stop the AI, click the stop button in the prompt field.
    
    The Flow Builder canvas then shows the edited flow.

## Review and Validate the Edited Flow

Inspect the AI-generated edits on the Flow Builder canvas, and confirm that the flow works as expected before you activate it.

1. Review the edits on the canvas. If an edit isn't what you want, undo it on the canvas, or describe a further edit in the Flow AI Agent panel.
    
    After AI edits a flow, the change summary in the panel includes links to the elements that it edited. Click a link to open that element's property editor and check the edit.
2. Test and validate your edited flow.
    1. Debug the flow to make sure that the edits work as expected.
    2. Check each edited element for accuracy and correct configuration.
3. When you're satisfied with the edits, save and activate the flow.