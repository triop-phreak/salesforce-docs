---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0e0c3be01288b90a62fe6dbf2fd2b5d991aee0cea231496a8b915dc0b1f09dc
title: Use Custom Variables for Agentforce Service Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/service_agent_email_use_context_variables_for_agentforce_svc_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.service_agent_email_use_context_variables_for_agentforce_svc_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d36da876e864b7691b81786795b744eb08d4cf08fd2db3f3edfe31fac225336
description: Agentforce Service Agent now passes inbound email context, such as the Case ID, into custom variables instead of bundling it with the user message. You can reference these variables in your topics and action inputs for more reliable automation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Use Custom Variables for Agentforce Service Email

Agentforce Service Agent now passes inbound email context, such as the Case ID, into custom variables instead of bundling it with the user message. You can reference these variables in your topics and action inputs for more reliable automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required
                add-on licenses vary by agent type.</a>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/resources-global/_corporate/images/checkmark.png" alt="Check mark"></span>This article applies to: Agentforce Service agents</p>
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/resources-global/_corporate/images/crossmark.png" alt="Cross mark"></span>This article doesn't apply to: Agentforce Employee agents</p>
              <p style="margin-bottom:0;">To learn about channel support for other agent types, see the documentation for
                that type.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146146e105">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">To create email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">Lightning Experience User </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">To edit public email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">Modify All Data, Manage Public Lightning Email Templates, or template
              ownership</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">To create Agentforce Service Agent email configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">Manage Agentforce Service Agents AND Manage AI Agents OR Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">To edit routing addresses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">To create Omni-Channel flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146146e105 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Your agent must have the Service Email Connection enabled to receive inputs to these variables.

- New Agents: Agentforce Service Agents have these variables predefined.
- Existing Agents: You must manually add these variables to your agent configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If your topics or actions rely on instructions like "find the case ID in the transcript," update your instructions to reference the specific variable names, such as emailCaseId.

## Manually Add Custom Variables

If you have an existing agent, follow these steps to ensure it can process email context correctly:

1. From Setup, in the Quick Find box, enter Agent, and then select **Agentforce Agents**.
2. Select your agent and click **Open in Builder**.
3. Deactivate your Agent. You cannot modify custom variables while the agent is active.
4. Click on the **Context tab** in the Builder.
5. Click **New Variable** and create a new variable for each email context.
6. Once all variables are added, click **Save** and then **Activate**.

Required Email Custom Variables     
| Name & API name | DescriptION | Data Type | set by Api | allow llm to use |
| --- | --- | --- | --- | --- |
| emailCaseId | Stores the Salesforce Case ID created by an inbound email. | Text | True | True/False\* |
| endUserEmail | Stores the email address of the person who sent the email. | Text | True | True/False\* |
| endUserContactId | Stores the Salesforce Contact ID assocaited with the sender. | Text | True | True/False\* |

Set "Allow LLM to use value" to True if you want the agent to reason with its data in its instructions, or False if it is only needed as an input for actions.

## Best Practices for Topic Instructions

Update your Topic and Action configurations:

- **Direct Mapping:** In your Action inputs, map the input directly to the custom variable (e.g., map a "Close Case" action input to emailCaseId).
- **Explicit Instructions:** Update Topic instructions to say: "Use the emailCaseId variable to identify the current record," rather than searching the conversation history.