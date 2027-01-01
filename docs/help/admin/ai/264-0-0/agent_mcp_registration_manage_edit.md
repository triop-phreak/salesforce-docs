---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 727a7fc955e2c52fc211a96d01b682e51acc7105acd766b663607fc00febca4a
title: Edit MCP Server Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_registration_manage_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37a0da7e8fb5aa317a2da7afc9b333fd8568e3d48128d1c5967ee37581b219a1
description: You can edit a server’s description. If your server uses OAuth 2.0, you can edit the identity provider URL, scope, client ID, and client secret. The server name, server URL, and authentication method aren’t editable.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Edit MCP Server Details

You can edit a server’s description. If your server uses OAuth 2.0, you can edit the identity provider URL, scope, client ID, and client secret. The server name, server URL, and authentication method aren’t editable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d208246e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208246e78 ">To manage MCP server registrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208246e78 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;type=5&amp;language=en_US" target="_blank">the required permissions for your agent
                type</a></td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Changes made to a server registration or the server itself can break associated agent actions in the asset library or added to any agents.

1. From Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Registry**.
2. Click the name of the server that you want to edit, and then click **Edit**.
3. Make your changes, and then click **Save**.