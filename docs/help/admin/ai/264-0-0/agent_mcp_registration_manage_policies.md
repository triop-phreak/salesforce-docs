---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cf468b893a7f7f5c59da8fcd8fe7f40258e9435a40836226e1ebea3a183e1bf
title: Manually Apply Policies from an MCP Server Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_registration_manage_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 564cc659ca6e792df897201167cdaf9399edbcbb4fa763dde58d44347da6ff02
description: Apply a policy to your MCP server to control access, set usage limits, and ensure compliance. You can add Agentforce Gateway policies that are available to apply manually.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manually Apply Policies from an MCP Server Record Page

Apply a policy to your MCP server to control access, set usage limits, and ensure compliance. You can add Agentforce Gateway policies that are available to apply manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d227796e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227796e78 ">To manage MCP server registrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227796e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Rule-based policies are automatically applied to MCP servers and agents that meet the conditions you specified, so they can’t be managed from an MCP server record page. To apply or remove a rule-based policy, edit the policy rules in Policy Builder.

1. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Registry**.
2. Click the name of the server you want to edit, and then select the **Policies** tab. If you’ve added any policies that apply to your server, they appear here.
3. To apply a policy, click **Apply Policy**.
    1. Select an existing MCP server policy available to apply manually, and then click **Apply Policy**.
    2. To create a new policy instead, click **Create Policy** to launch Policy Builder.

You can create, apply, and remove policies from Policy Builder in [Agentforce Gateway](https://help.salesforce.com/s/articleView?id=ai.agentforce_gateway_policies.htm&release=264.0.0&type=5 "Use Agentforce gateway policies to protect connections to your external APIs and Model Context Protocol (MCP) servers. Control access, set usage limits, and ensure compliance."). From Setup, in the Quick Find box, enter Agentforce Gateway, and then select **Policies**.