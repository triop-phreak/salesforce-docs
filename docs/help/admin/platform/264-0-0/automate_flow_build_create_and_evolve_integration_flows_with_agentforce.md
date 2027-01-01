---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba293f4f520179aa08eb3630199be2fff5972bf287e1ef7ba9671df9f48d6246
title: "Create, Evolve, and Summarize MuleSoft for Flow: Integration Flows with Agentforce (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_create_and_evolve_integration_flows_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_and_evolve_integration_flows_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feec90db82c062c6fc337679eb3e6d60333ce58646f48ef5756d6d59fa05de6e
description: "Use natural language to generate AI-powered MuleSoft for Flow: Integration flows that connect your org to external systems and then edit or summarize existing flows by using Agentforce."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create, Evolve, and Summarize MuleSoft for Flow: Integration Flows with Agentforce (Beta)

Use natural language to generate AI-powered MuleSoft for Flow: Integration flows that connect your org to external systems and then edit or summarize existing flows by using Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d162184e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">To create, view, edit, and delete MuleSoft for Flow: Integration
              connections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">Manage Integration Connections</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">To open, edit, create, activate, or deactivate a flow using all flow types,
              elements, and features available in Flow Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">To create and edit External System Change-Triggered flows in the Automation
              app, regardless of sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">
              <p>Manage Flow</p>
              <p>OR</p>
              <p>Create or Edit Flows</p>
              <p>AND</p><a name="automate_flow_build_create_and_evolve_integration_flows_with_agentforce__d3974e299"><!-- --></a>
              <ul id="automate_flow_build_create_and_evolve_integration_flows_with_agentforce__d3974e299">
                <li>View Flows </li>

                <li>View All Non-Admin Flows </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">To create and edit External System Change-Triggered flows owned by or shared
              with you with Read/Write access in the Automation app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">
              <p>Create or Edit Flows</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Flows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">To use MuleSoft for Flow: Integration templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">
              <p>Create or Edit Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Flows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">To use MuleSoft for Flow: Integration templates as a non-System Admin:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162184e79 ">App Framework Manage Template</td>

          </tr>
        </tbody>
      </table>

## Create a MuleSoft for Flow: Integration Flow with Agentforce

**Prerequisites**

To use Agentforce in MuleSoft for Flow: Integration, complete these steps:

- Turn on [Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) in Setup. This setting is on by default.
- Verify that your org has [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US) provisioned and enabled.
- Turn on Agentforce flow automation (Beta) in Process Automation Settings.

**Considerations**

This feature doesn't consume generative AI credits. For more information, see [Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Draft, evolve, and summarize flows with Agentforce is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Use [Agentforce](https://www.salesforce.com/agentforce/guide/) to generate integration automations in real time based on natural language prompts.

1. Open the Automation app and select the **Flows** tab.
2. In **Use Agentforce to Help You Build (Beta)**, click **Get Started (Beta)**.
3. In the Instructions field, enter a natural language prompt that describes the full automation, including specific field mappings and the exact connection name to use.
    
    For example, enter: "When a user creates a ticket in Zendesk, create a case in Salesforce. Set the polling frequency for the trigger to 5 minutes. Map the Zendesk Description field to the Salesforce Case description field, and update the Salesforce custom field `Cust_Zendesk_Ticket_Id` with the Zendesk ticket ID. Use the `my_zendesk`connection for the Zendesk connector."
4. Click **Draft with Agentforce (Beta)**.
    
    Agentforce uses your prompt to generate the flow on the Flow Builder canvas. It automatically determines the [flow type](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow."), identifies the external systems, maps objects, selects the relevant trigger, and scaffolds the appropriate action.
5. Review the generated flow in Flow Builder. Check the steps for accuracy, focusing on mandatory field mappings and the logic generated for data type mismatches (for example, String to Number). Configure or change the preferred polling frequency for external system triggers, if applicable.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)
    
    Important
    
    Correct any errors or warnings that appear in the left pane before you proceed. If the flow requires a custom field (for example, `Cust_QBO_Customer__c`) and that field is missing, Agentforce generates the flow with an error. To resolve this, manually [create the required custom field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US) on the relevant Salesforce object.
6. [Test and validate the flow logic](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_testing.htm&release=264.0.0&type=5 "Test your flow before activation to catch errors, verify every path, and prevent data issues. Depending on the flow type, use Test Mode or the Flow Builder debugger to test different scenarios with sample data.").
7. Save the flow, and then review the suggested Flow Label and provide a value for the API Name.
8. [Activate the flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&release=264.0.0&type=5 "You can activate or deactivate a flow from the Automation app Flows tab or the Flow Builder canvas.").

## Evolve an Existing MuleSoft for Integration: Integration Flow with Agentforce

Use natural language prompts in the Agentforce side panel to modify, update, or evolve the logic, mappings, or configurations of an existing MuleSoft for Flow: Integration flow in Flow Builder.

1. Open the flow in Flow Builder.
2. In the Agentforce side panel, enter a prompt that describes the update, such as a change to logic, mappings, or configurations.

## Summarize a Flow with Agentforce

Use Agentforce to summarize new and existing MuleSoft for Flow: Integration flows in Flow Builder. Generate summaries of varying lengths to understand the logic and purpose of your integration flows. Add the summary to the flow description so that anyone can understand how the flow works.

Agentforce creates three types of summaries:

- **Short**: Provides a brief description of what the flow does in one or two sentences and includes references to subflows.
- **Standard**: Provides a high-level overview of the flow, including information about modified objects and subflows.
- **Longer**: Describes all flow steps and includes input and output variables, the objects that the flow changes, and any subflows. This type is the default.

1. Open the flow in Flow Builder.
2. In the Agentforce side panel, click **Summarize Flow**.
    
    If the Agentforce side panel isn't visible, click ![Agentforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_einstein_icon.png) in the menu bar.
3. To change the length of the generated summary, click **Make Shorter** or **Make Longer**. Agentforce generates a **Longer** flow summary by default.
4. (Optional) Add the summary to a flow description:
    1. To replace an empty description, click **Add to Description**.
    2. To update an existing description, click ![Copy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_copy_icon.png) under the summary, and then click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_edit_version.png). Paste the summary into the Description field and save your changes.
    3. Click **Done**.