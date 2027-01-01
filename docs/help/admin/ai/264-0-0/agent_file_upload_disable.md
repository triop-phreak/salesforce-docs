---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20aaedc63e3ffebf23619b6b7f44c46a2010947d2fab4eae9e21f291bbc21d2d
title: Turn Off File Uploads for an Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_file_upload_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_file_upload_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dade67ed726619e1575361fb921139b8c2cd1971f32fcf3a5347ec6fcac22b98
description: If you no longer want your agent to be able to receive files, turn off file upload capabilities at the agent level.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Turn Off File Uploads for an Agent

If you no longer want your agent to be able to receive files, turn off file upload capabilities at the agent level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d28706e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28706e78 ">To turn off file uploads for an AI agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28706e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

File upload capabilities are configured separately for the client and for the agent, so you can control which clients accept file uploads. For example, on Enhanced Chat v1 and v2, [the Let customers send files to service reps and AI agents setting](https://help.salesforce.com/s/articleView?id=service.enhanced_chat_customer_file_types.htm&type=5&language=en_US) controls whether users can attach a file in the chat window.

When file uploads are disabled for the agent and not the client, the agent receives files and stores them. The files aren't used in the agent conversation or sent to the LLM. If you don't want your agent to receive and store files, turn off file upload capabilities for any clients your agent is connected to.

These controls limit file upload capabilities at the agent level.

- For an agent to receive file uploads, Data 360 must be enabled.
- If you don’t specify a mode and your agent can receive file uploads, `error` mode applies by default. When a user tries to attach a file, the agent sends a customizable error message.
- If your agent is in `auto` or `managed` mode and you haven't added explicit instructions that your agent can accept file uploads, your agent generally redirects the conversation to the Off Topic system subagent when it receives a file.

To turn off file uploads for your agent, modify your agent's script.

1. From the Agents list in the Agentforce Studio app, open the agent you no longer want to receive file uploads.
2. If you’re viewing the agent in Canvas view, switch to Script view.
3. In your agent's config block, add the `file_upload` field and specify a `mode` value of either `disabled` or `error`.
    
    - `disabled`—File uploads are turned off silently. If a user tries to attach a file, the upload fails and the conversation continues with no error message. The file is received and stored, but isn't used in the agent conversation or sent to the LLM.
        
        ```
        config:
            developer_name: "Support_Agent"
            agent_label: "Customer Support Agent"
            file_upload:
                mode: "disabled"
        ```
    - `error`—File uploads are turned off. If a user tries to attach a file, the agent sends an error message. Use the optional message field to define an error message. The file is received and stored, but isn't used in the agent conversation or sent to the LLM.
        
        ```
        config:
            developer_name: "Support_Agent"
            agent_label: "Customer Support Agent"
            file_upload:
                mode: "error"
                message: "Sorry, I can't accept files. Is there something else I can help you with?"
        ```
4. Save your changes.
5. To confirm that file uploads have been turned off for your agent, start a preview conversation in Agentforce Builder and attempt to send a file.