---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75f8306cd229e458f8359de75ac81e78899e0d9d93114e259e902292ed53721d
title: Move Existing Agents to the Headless Toolkit App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_migrate_third_party_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_migrate_third_party_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02f1b9b18f34cbe472655d2db45325931be76f2e8474f1a2b0e61e2e732acb36
description: When you register a third-party agent, the Headless Toolkit App sets up an external client app (ECA) for you automatically. Choose your starting point based on how your agent connects to Salesforce today.
products:
  - Salesforce Platform
release: "264"
---
# Move Existing Agents to the Headless Toolkit App

When you register a third-party agent, the Headless Toolkit App sets up an external client app (ECA) for you automatically. Choose your starting point based on how your agent connects to Salesforce today.

## Find Your Starting Point

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3875e39">Your Situation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3875e42">What to Do</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Your Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e39 ">You haven't registered your third-party agent yet.</td>

            <td data-label="What to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e42 ">Learn <a href="https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_why_register_agents.htm&amp;release=264.0.0&amp;type=5" title="Registering a third-party agent in the Headless Toolkit App gives you Agentic Security to identify, scope, and monitor third-party agents. Registration also unlocks Salesforce tools, such as Salesforce Hosted MCP Servers and Metadata Grounding, that agents need to work in your org. Learn how registering in the Headless Toolkit App differs from connecting an agent only through an external client app (ECA).">why you should register your agent</a>. Then <a href="https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&amp;release=264.0.0&amp;type=5" title="Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.">prepare your org for the
                Headless Toolkit App</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Your Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e39 ">You connected your agent to the sObject Servers or Headless 360 MCP Server (Beta) through an ECA and want to move to the Headless Toolkit App.</td>

            <td data-label="What to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e42 ">
              <a href="https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&amp;release=264.0.0&amp;type=5" title="Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.">Register each agent in
                the Headless Toolkit App</a>, because existing connections don't migrate. An ECA
              alone can no longer connect a third-party agent to Salesforce Hosted MCP Servers.
              Registration gives your agent an identity, which the latest MCP server
              requires.
            </td>

          </tr>
          <tr class="">
            <td data-label="Your Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e39 ">You connected your agent to the Headless 360 MCP Server (Beta) through an ECA and don't want to move yet.</td>

            <td data-label="What to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e42 ">Your existing MCP connection keeps working for one year after the
              release of the Headless Toolkit App. You can't set up new ECA connections to
              Salesforce MCP servers. To connect a new agent, or to use the latest MCP server and
              other capabilities, <a href="https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&amp;release=264.0.0&amp;type=5" title="Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.">register your agents with the Headless Toolkit App</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Your Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e39 ">You use the Headless 360 MCP Server (Beta).</td>

            <td data-label="What to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e42 ">Salesforce can retire a beta server at any time. To move to the
              latest MCP server, <a href="https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&amp;release=264.0.0&amp;type=5" title="Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.">register your agents with the Headless Toolkit App</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Your Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e39 ">
              <p>You use an agent from an AI partner that has a Salesforce Go
                page, such as Claude, and need to register it.</p>
              <p style="margin-bottom:0;">AI partners include Claude,
                ChatGPT (Beta), Microsoft Copilot (Beta), AWS Quick (Beta), Grok Bot (Beta), and
                Google Gemini (Beta).</p>
            </td>

            <td data-label="What to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e42 ">Turn on the partner's integration with Salesforce Go first.
              Salesforce Go activates the Salesforce MCP server and creates the permission set
              that the partner's users need. See <a href="https://help.salesforce.com/s/articleView?id=platform.what_salesforce_platform_is.htm&amp;type=5&amp;language=en_US" target="_blank">Connect an AI Partner to Salesforce</a>. For a
              partner that is generally available, such as Claude, after you assign the permission
              set to your users, register the agent in the Headless Toolkit App.</td>

          </tr>
          <tr class="">
            <td data-label="Your Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e39 ">You use a standard Connected App, an external client app (ECA), or raw REST or SOAP APIs for a
              custom app, not an agent.</td>

            <td data-label="What to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e42 ">Nothing changes. Your custom app keeps working as it does
              today.</td>

          </tr>
          <tr class="">
            <td data-label="Your Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e39 ">You want to register a first-party Agentforce agent.</td>

            <td data-label="What to Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d3875e42 ">
              <p>You can't register first-party agents in the Headless Toolkit App.</p>
              <p style="margin-bottom:0;">Agent Tracing (Beta) also shows Agentforce agent activity, so you can
                review that activity alongside your third-party agents.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note Customers purchasing new subscriptions or renewing on or after December 8, 2026 must register all personal agents that use Salesforce APIs by March 8, 2027. All other customers that use agents via APIs must register agents and migrate connections upon renewal, provided, these Customers may opt at any time to register their agents to benefit from the capabilities inherent in agent registration. Use of the Salesforce MCP Server and Metadata Grounding MCP Server, targeted to GA in December, will require registration regardless of purchase or renewal date. Salesforce reserves the right to enforce these requirements. GA MCP servers that were released before December 2026, will be retired in December 2027 and do require agent registration. Beta MCP servers can be retired at any time. For details, see [Understand Agent Actions in Headless Use Cases](https://help.salesforce.com/s/articleView?id=005360285&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note All purchasing decisions should be based on products and features that are currently available.