---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcea9b3b003af8f1d34e3777ffb3376268b6e72afbf850ab6b856a2aa5d201aa
title: Invoke Enterprise Sales Management Invocable Methods by Using Agentforce Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_invoke_esm_invocable_actions_by_using_agentforce_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_invoke_esm_invocable_actions_by_using_agentforce_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d442eab12c9534d79294de7547db72327a9049825714d7e187b9da889de707b2
description: Expose your Enterprise Sales Management invocable methods as Agentforce actions so that agents can trigger enterprise service workflows directly within a conversation.
products:
  - Communications
release: "264"
---
# Invoke Enterprise Sales Management Invocable Methods by Using Agentforce Actions

Expose your Enterprise Sales Management invocable methods as Agentforce actions so that agents can trigger enterprise service workflows directly within a conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management and the Agentforce for Communications add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77683e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77683e71 ">To use invocable methods as Agentforce actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77683e71 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>CME Agentforce</p>
              <p>AND</p>
              <p style="margin-bottom:0;">CME Agentforce Custom</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up Agentforce for Enterprise Quoting in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_enterprise_quoting_in_enterprise_sales_management.htm&release=264.0.0&type=5 "Configure your environment to enable your team to build custom agent actions using ESM invocable actions optimized for complex quoting.").

1. [Assign Permission Sets to Use Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_sets_to_use_invocable_actions.htm&language=en_US&type=5).
2. From Setup, in the Quick Find box, enter Agent and select **Agentforce Agents**.
3. To open an existing agent, select an agent with Agentforce Employee Agent type, and click **Open in Builder**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note To create an agent, click **New Agent**. Make sure to create an agent with Agentforce Employee Agent type. See [Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US). Agentforce Service Agent type is not supported.
4. To create a subagent, click **New**, and select **New Subagent**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note To add a subagent from the asset library, click **New** and select **Add from Asset Library**.
5. Enter the subagent label, description, scope, and instructions based on your business requirements.
6. Click **Next**, and then select **Finish**.
7. To create an agent action by using an invocable method, open the subagent that you created.
8. On the This Subagent’s Actions tab, click **New**, and select **Create New Action**.
9. On the Create an Agent Action page, select **Apex** as the reference action type, **Invocable Methods** as the reference action category, and select the invocable method for reference action.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note To see invocable methods, make sure that you’ve [Set Up Agentforce for Enterprise Quoting in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_agentforce_for_enterprise_quoting_in_enterprise_sales_management.htm&release=264.0.0&type=5 "Configure your environment to enable your team to build custom agent actions using ESM invocable actions optimized for complex quoting.").
10. Click **Next**.
11. Select **Require input** for parameters to get input from the user.
12. To show the response in conversation, select **Show in Conversation** for the output parameters.
13. To save your changes, click **Finish**.
14. To use agent actions, enter the instructions based on your requirements in the conversation preview.