---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 738402379c579b7d8460cf4238b7312744779c4db343455daf580db814345c9a
title: Supported MCP Server Authentication Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07ab197bc4fe6bb81ce27bc5a0a8be9f964140b0ae1d1bfd9e305073df5c7b1e
description: Use available authentication methods to register and connect to your MCP server.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Supported MCP Server Authentication Methods

Use available authentication methods to register and connect to your MCP server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Authentication Methods - MCP for Agentforce">
        <caption>Supported Authentication Methods - MCP for Agentforce</caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:60%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124115e83">Authentication Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124115e86">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124115e89">Agent Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Authentication Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e83 ">OAuth 2.0 client credential</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e86 ">OAuth 2.0 client credentials include an identity provider URL,
              scope (optional), client ID, and client secret. You can usually find
              this information in your identity provider’s settings or
              documentation, or in the documentation for the MCP server you’re
              registering.</td>

            <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e89 ">
              <ul>
                <li>Agentforce Service agent</li>

                <li>Agentforce Employee agents</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Authentication Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e83 ">External Credential with Per-User Auth (browser flow)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e86 ">End users access the server with their own credentials instead of
              a system-to-system OAuth 2.0 client credentials connection. Users
              must be Salesforce-authenticated at run time to access tools on the
              MCP server. For an overview, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&amp;type=5&amp;language=en_US" target="_blank">Named Credentials</a> in
              Salesforce Help and the <a href="https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html" target="_blank">Get Started with Named
                Credentials</a> in our developer documentation.</td>

            <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e89 ">
              <ul>
                <li>Agentforce Employee agents (only)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Authentication Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e83 ">No Authentication</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e86 ">MCP server requires no authentication.</td>

            <td data-label="Agent Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d124115e89 ">
              <ul>
                <li>Agentforce Service agent</li>

                <li>Agentforce Employee agents</li>

              </ul>
            </td>

          </tr>





        </tbody>
      </table>

See [Register a Third-Party MCP Server in Agentforce Registry](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&release=264.0.0&type=5 "Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.").