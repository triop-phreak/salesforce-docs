---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c86793aedc3db5b20440a927a444dd4a6911c257d497f6b90110f7a1befeef0
title: Manage Connection Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_connections_set_up_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_connections_set_up_inputs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bb4effb3dc0c8261817bc8ab01f1b7f79ce7ef05d4a9b1b995126568f188a1e
description: Connection inputs ensure consistency across agents that use the same connection. Connection inputs can’t be edited during a conversation, ensuring that the values are consistent throughout the agent's interaction. You can customize a specific agent’s connection inputs without impacting other agents.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Connection Inputs

Connection inputs ensure consistency across agents that use the same connection. Connection inputs can’t be edited during a conversation, ensuring that the values are consistent throughout the agent's interaction. You can customize a specific agent’s connection inputs without impacting other agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d179329e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179329e80 ">To edit connection inputs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179329e80 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

Before you begin, create a service agent and add the [Marketing Email connection](https://help.salesforce.com/s/articleView?id=ai.agent_surfaces_ref.htm&release=264.0.0&type=5 "Each connection gives your agent context about specific channels.") to it. Currently, only the Marketing Email connection includes connection inputs.

1. From the App Launcher, enter Agent, and then select the **Agentforce Studio** app.
2. On the Agents tab, click the name of your agent.
3. On the Explorer panel, click **Routing** under Marketing Email.
4. To edit a connection input, click its name in the Inputs section. In the Edit Input window, you can change the input’s details, such as its data type and default value.
    
    Your changes only apply to the current agent and don't impact other agents that use the same connection.
5. Save your changes.

To test connection inputs, chat with the agent on a connected channel.