---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6035b5ecbabe1e31fa77deb4fe621ce5c1d17aecc3804d2ec423b8298574e208
title: Invoke CPQ Invocable Methods by Using Agentforce Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invoke_cpq_invocable_methods_by_using_agentforce_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invoke_cpq_invocable_methods_by_using_agentforce_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36cbdb468b2e49aaa24c1910777849ddb200151b7c9b36d068638351120e5974
description: To use the Industries CPQ Apex invocable method as an agent action, add specific instructions to invoke the agent action associated with the invocable method. When you call invocable methods as Agentforce actions, Agentforce can interact with CPQ data and perform actions in CPQ. These actions can use CPQ invocable methods to create and update CPQ objects, such as quotes, products, and line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Invoke CPQ Invocable Methods by Using Agentforce Actions

To use the Industries CPQ Apex invocable method as an agent action, add specific instructions to invoke the agent action associated with the invocable method. When you call invocable methods as Agentforce actions, Agentforce can interact with CPQ data and perform actions in CPQ. These actions can use CPQ invocable methods to create and update CPQ objects, such as quotes, products, and line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d298677e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d298677e69 ">To use invocable methods as Agentforce actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d298677e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>CME Agentforce</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CME Agentforce
                Custom</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set up Agentforce for cart operations](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_cart_operations.htm&release=264.0.0&type=5 "To give sales reps and other users access to the powerful generative AI features, invocable methods, and flows across Communications, Media, and Energy & Utilities managed package, admins must set up Agentforce, invocable methods, and deploy Agentforce static resource files. Sales reps can work with the invocable actions and flows provided in Communications, Media, and Energy & Utilities managed package.").

1. Assign these permission sets to user. For instructions, see [Assign Permission Sets to Use Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_sets_to_use_invocable_actions.htm&language=en_US&type=5).
    
    - CME Agentforce
    - CME Agentforce Custom
2. From Setup, in the Quick Find box, enter Agent and select **Agentforce Agents**.
3. To open an existing agent, select an agent with Agentforce Employee Agent type, and click **Open in Builder**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note To create an agent, click **New Agent**. Make sure to create an agent with Agentforce Employee Agent type. See [Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US). Agentforce Service Agent type is not supported.
4. To create a subagent, click **New**, and select **New Subagent**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note To add a subagent from the asset library, click **New** and select **Add from Asset Library**.
5. Enter the subagent label, description, scope, and instructions based on your business requirements.
6. Click **Next**, and then select **Finish**.
7. To create an agent action by using an invocable method, open the subagent that you created.
8. On the This Subagent’s Actions tab, click **New**, and select **Create New Action**.
9. On the Create an Agent Action page, select **Apex** as the reference action type, **Invocable Methods** as the reference action category, and select the invocable method for reference action.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note To see invocable methods, make sure that you’ve [Set Up Agentforce for Cart Operations](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_cart_operations.htm&release=264.0.0&type=5 "To give sales reps and other users access to the powerful generative AI features, invocable methods, and flows across Communications, Media, and Energy & Utilities managed package, admins must set up Agentforce, invocable methods, and deploy Agentforce static resource files. Sales reps can work with the invocable actions and flows provided in Communications, Media, and Energy & Utilities managed package.").
10. Click **Next**.
11. Select **Require input** for parameters to get input from the user.
12. To show the response in conversation, select **Show in Conversation** for the output parameters.
13. To save your changes, click **Finish**.
14. To use agent actions, enter the instructions based on your requirements in the conversation preview.

#### See Also

- [Call an Agent from a Flow or Apex Class](https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_apex.htm&language=en_US)
- [Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&language=en_US)