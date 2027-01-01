---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c86cbcbac27c1fa4900e0cd89c39aff6e9d3a1e3fc0918df7bdb2cf63364ec4
title: "Configure Personalization: Get Context Action"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_configure_get_context_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_configure_get_context_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e5ba536f19843f5502173968f7201f0c1613c7efe2f14cce84c340a193f60f9
description: Use Salesforce Personalization with Agentforce to enable your agents to make better decisions based on real-time access to summarized profile data.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Personalization: Get Context Action

Use Salesforce Personalization with Agentforce to enable your agents to make better decisions based on real-time access to summarized profile data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Professional</strong>, and <strong>Developer</strong> editions with <span>Data 360</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36565e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36565e74 ">To assign actions to a subagent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36565e74 ">
              <p>Manage AI agents AND the required permissions for your agent type</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Meet these prerequisites before configuring the agent subagent to add the Get Context action and update the instructions.

- Set up [Data 360.](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm&language=en_US)
- Set up the required profile [data graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_build_and_manage_data_graphs.htm&language=en_US) with either the Individual ID or the Unified Individual ID as the root DMO, containing useful contextual information to help your agent perform actions more effectively.
- [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).

1. Launch the agent and add the Personalization: Get Context action to the required subagent using the instructions in [Add an Action to a Subagent in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_add.htm&language=en_US). If you're editing a standard subagent, use the instructions in [Edit a Standard Subagent in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_edit.htm&language=en_US).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_tip.png)
    
    Tip You can add the action to multiple subagents, and new subagents.
2. From the Subagent Configuration tab, edit the subagent field to add a new instruction and paste the following instruction.
    
    `If an individualId is known, before performing another action, call the createContextPersonalization action to retrieve {DataGraph API Name} context. Use the sourceId {Agent Version ID} and subjectId {Subagent API Name}.`
    
    | field | description |
    | --- | --- |
    | DataGraph API Name | The API name of the data graph representing your individual. You can find this on the Data Graphs tab. |
    | Agent Version ID | The version ID of the agent. You can find it appended to the end of the URL when editing the agent in Agent Builder. |
    | Subagent API Name | The API name of the subagent you're currently editing. You can find this in the Subagent Configuration tab. |
    
    Example: `If an individualId is known, before performing another action, call the createContextPersonalization action to retrieve IndividualDG context. Use the sourceId 0X9SB000000ymMj0AI and subjectId CustomerServiceAssistant.`
3. (Optional) Add additional instructions to guide the agent to use the data from the data graph in a specific way. For example, you can instruct the agent to call createContextPersonalization only once per subagent if you don’t expect real time updates to the source data graph during the conversation.
4. To save your changes, click **Finish**.
5. Activate the agent.

After activation, allow the agent a minimum of 60 seconds to allow Personalization to preprocess the configuration.

#### See Also

- [_Salesforce Help:_ Personalization: Get Context](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_personalization_get_context.htm&language=en_US)