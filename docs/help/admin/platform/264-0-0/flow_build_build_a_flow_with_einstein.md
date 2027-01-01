---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf687ab2b38cf7acc8d4770bf37d79ff5c4fcba3bb2e658105f2ffd72cc9c5ab
title: Draft a Flow with AI in Flow Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_build_a_flow_with_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_build_a_flow_with_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc9de60f344f58919ecdace62bf69b65cb22a7f407b2b4a196584d5077274f0
description: Describe the flow that you want, and AI asks questions to fill in the gaps, shows you an implementation plan, and builds the flow on the canvas after you approve the plan.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Draft a Flow with AI in Flow Builder (Beta)

Describe the flow that you want, and AI asks questions to fill in the gaps, shows you an implementation plan, and builds the flow on the canvas after you approve the plan.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d94054e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94054e82 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94054e82 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

To draft flows with AI, turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_enable.htm&type=5) and the Headless 360 MCP Server (Beta) in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note AI in Flow Builder supports autolaunched, record-triggered (before save, after save, and record delete), schedule-triggered, and screen flows.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Click **New Flow** in Setup or **New** in the Automation app. In the Build flows with AI (Beta) section, click **Get Started**.
3. Write instructions in one of these ways.
    - To write instructions from scratch, describe what you want to automate in the **Instructions** field.
    - To get started with sample instructions, expand **Get Started with Sample Instructions** and select a sample. The sample instructions automatically appear in the **Instructions** field. Edit the instructions as needed.
4. Click **Draft with AI (Beta)**.
    
    Flow Builder opens, and the Flow AI Agent panel shows the plan for your initial prompt.
    
    If you don't want to use the AI plan and build the flow yourself, click **Build Manually**.
5. Review the plan in the Flow AI Agent panel.
    
    If AI needs more information, it asks questions in the panel, one at a time. Answer each question.
    
    - To build the flow, click **Create Flow**.
    - To edit the plan, click **Edit Plan**, and then describe the edits that you want. AI gives you a new plan to review.
    
    While AI builds the flow, the panel shows a processing indicator, and the canvas is locked. You can type your next request, but you can't send it until AI finishes. To stop the AI agent, click the stop button in the prompt field. When the flow is ready, it appears on the canvas in draft mode.
6. Check the draft flow for accuracy and safety.
    
    After AI edits a flow, the change summary in the panel includes links to the elements that it edited. Click a link to open that element's property editor and check the edit.
7. If the flow doesn't meet your needs, take one of these actions.
    - Describe the edits that you want in the Flow AI Agent panel. See [Edit a Flow with AI (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_evolve_flow_with_einstein.htm&release=264.0.0&type=5 "Edit your existing flows in the Flow AI Agent panel by describing the edits in natural language. You can add elements, update properties and conditions, and remove outdated components.").
    - Edit the flow on the canvas.
    - Undo the changes on the canvas.
8. Save your work.
9. When the flow meets your needs:
    1. Debug and test the flow.
    2. Activate the flow.

#### See Also

- [Best Practices for Using AI with Flows (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_best_practices_and_considerations_for_einstein_for_flow.htm&release=264.0.0&type=5 "Get the best results when you use AI to draft, edit, and summarize flows.")
- [Example Instructions for Drafting Flows with AI (Beta)](https://help.salesforce.com/s/articleView?id=platform.flow_build_example_einstein_for_flow_instructions.htm&release=264.0.0&type=5 "Use AI in Flow Builder to create accurate draft flows by providing clear, detailed instructions about your requirements. Base your instructions on example patterns that describe when the flow starts and what actions it should take.")
- [Considerations for AI-Drafted Flows and Formulas (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_einstein_considerations.htm&release=264.0.0&type=5 "Supported functionality, usage requirements, and important limitations when using AI to draft flows and formulas.")
- [_Salesforce Help_: About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [_Video_: Get to Know AI in Flow Builder](https://salesforce.vidyard.com/watch/Wfhwp7gReQTATYZwdEF8Gk)