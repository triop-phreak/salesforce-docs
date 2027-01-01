---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4768c489ec51c8f480e75875e68c146bc4a19f11fe18f408c9436ea0e1753f1
title: Why Register Your Third-Party Agent in the Headless Toolkit App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_why_register_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_why_register_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4903cebb9c4ac45d3e4e93ca8c72c08d26fd91031699f1c6ab6c0c537437bbd
description: Registering a third-party agent in the Headless Toolkit App gives you Agentic Security to identify, scope, and monitor third-party agents. Registration also unlocks Salesforce tools, such as Salesforce Hosted MCP Servers and Metadata Grounding, that agents need to work in your org. Learn how registering in the Headless Toolkit App differs from connecting an agent only through an external client app (ECA).
products:
  - Salesforce Platform
release: "264"
---
# Why Register Your Third-Party Agent in the Headless Toolkit App

Registering a third-party agent in the Headless Toolkit App gives you Agentic Security to identify, scope, and monitor third-party agents. Registration also unlocks Salesforce tools, such as Salesforce Hosted MCP Servers and Metadata Grounding, that agents need to work in your org. Learn how registering in the Headless Toolkit App differs from connecting an agent only through an external client app (ECA).

## How Registration Helps Secure Your Org

When you register a third-party agent, you tell Salesforce which agent connects to your org. Salesforce records the agent's identity, so Salesforce can tell the agent's requests apart from a person's requests or a system integration's requests.

Registration is required for third-party agents that connect to Salesforce. It also gives you and your security team a clear record of which agents act in your org, what each agent can reach, and what each agent did. With that record, you can approve agents faster, keep their access limited to their jobs, and answer questions about what your agents do.

## What Registration Gives Your Agent

When you register a third-party agent, the Headless Toolkit App gives you these capabilities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2228e54">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2228e57">What It Gives Your Agent</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Included Agent Actions</strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">An Agent Action is one action an agent takes, like reading or
              updating a record. Included Agent Actions cover that work first, and Flex Credits
              cover any extra. See <a href="https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&amp;release=264.0.0&amp;type=5" title="An Agent Action is one metered action that a registered third-party agent performs in your org, such as reading a record, updating a record, or running a flow or Apex action. Learn how Salesforce counts the work that registered third-party agents perform as an Agent Action, how included Agent Actions and Flex Credits cover it, and how Flex Credits apply to Agent Tracing (Beta) data.">How Third-Party Agents Are Metered</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Salesforce Hosted MCP Servers</strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">Provides Model Context Protocol (MCP) tools that connect agents
              to your org through a governed path. See <a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html" target="_blank">Salesforce Hosted MCP Servers</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Metadata Grounding</strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">Gives agents, including coding agents, context about your data and metadata from Salesforce Catalog. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_metadata_grounding_capabilities.htm&amp;type=5&amp;language=en_US" target="_blank">Metadata Grounding</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Metadata-Driven Agent UI </strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">Applies the same business rules in the agentic UI that apply to
              human users, such as required fields, restricted picklists, read-only enforcement,
              and validation. No setup is required. See <a href="https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui.htm&amp;language=en_US" target="_blank">Metadata-Driven Agent UI</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Headless Experience Layer (HXL)</strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">Gives agents a richer way to show Salesforce results. HXL is a
              platform for building widgets, which are interactive pieces of content such as a
              dashboard that summarizes your data or a table with action buttons. Instead of plain
              text in a chat, agents can return a widget. No setup is required. See <a href="https://developer.salesforce.com/docs/platform/hxl/guide/get-started.html" target="_blank">HXL</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Agentic Security: Agent Identity</strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">Gives the agent its own identity, so you can tell which agent
              performed each action.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Agentic Security: Agent Access</strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">Defines what the agent can access and do.</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e54 "><strong>Agentic Security: Agent Tracing (Beta)</strong></td>

            <td data-label="What It Gives Your Agent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e57 ">
              <p>Tracks agent activity, including the tool calls the agent makes, so you can
                review what it did.</p>
              <p style="margin-bottom:0;">Accessing span data through Agent Tracing (Beta) consumes Flex Credits. Because
                agent trace and span data is captured and stored in Data 360, Salesforce applies
                it to your Data 360 storage allocation. Agent Tracing (Beta) usage doesn’t count
                as an Agent Action. To see this usage, see Digital Wallet.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note After you register a third-party agent, Salesforce Hosted MCP Servers and Metadata Grounding need additional setup.

## ECA vs. the Headless Toolkit App

An external client app (ECA) is a packageable framework for integrating a third-party application with Salesforce by using APIs and security protocols. Direct ECA setup is built for system-to-system integrations, not for AI agents. When you register an agent in the Headless Toolkit App, the app creates the ECA for you. The app also adds Agentic Security and other capabilities, so you can manage and govern your third-party agents in one place.

Here's how an existing ECA connection compares with registering in the Headless Toolkit App.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:37.5%">
          <col style="width:37.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2228e206">Comparison</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2228e209">Existing ECA Connection</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2228e212">Register in the Headless Toolkit App</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Comparison" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e206 "><strong>Create ECA</strong></td>

            <td data-label="Existing ECA Connection" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e209 ">Manual. You create and configure an ECA yourself.</td>

            <td data-label="Register in the Headless Toolkit App" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e212 ">Automated. When you register your third-party agent in the
              Headless Toolkit App, the app creates and configures the ECA for you.</td>

          </tr>
          <tr class="">
            <td data-label="Comparison" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e206 "><strong>Agentic Security</strong></td>

            <td data-label="Existing ECA Connection" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e209 ">Not included</td>

            <td data-label="Register in the Headless Toolkit App" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e212 ">Included</td>

          </tr>
          <tr class="">
            <td data-label="Comparison" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e206 "><strong>Other Capabilities</strong></td>

            <td data-label="Existing ECA Connection" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e209 ">Headless 360 MCP Server (Beta)</td>

            <td data-label="Register in the Headless Toolkit App" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e212 ">Salesforce MCP Server, Metadata Grounding, UI Semantics, and
              Headless Experience Layer</td>

          </tr>
          <tr class="">
            <td data-label="Comparison" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e206 "><strong>Cost</strong></td>

            <td data-label="Existing ECA Connection" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e209 ">The Headless 360 MCP Server (Beta) and Metadata Grounding (Beta)
              don't use Agent Actions. Their use counts against limits or other usage types,
              depending on what you invoke and where you use it.</td>

            <td data-label="Register in the Headless Toolkit App" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e212 ">
              <p>Included Agent Actions cover the work first. After that, additional Agent
                Actions use Flex Credits.</p>
              <p style="margin-bottom:0;">Agentic Security features come with your Salesforce license.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Comparison" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e206 "><strong>Best For</strong></td>

            <td data-label="Existing ECA Connection" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e209 ">Custom apps and system integrations that aren't AI agents.</td>

            <td data-label="Register in the Headless Toolkit App" class="slds-cell-wrap" style="vertical-align:top;" headers="d2228e212 ">Third-party agents.</td>

          </tr>
        </tbody>
      </table>

Existing ECA connections keep working for one year after the release. If your third-party agents connect through an ECA today, [register them in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.").