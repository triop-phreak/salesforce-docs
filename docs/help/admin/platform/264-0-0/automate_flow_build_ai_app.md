---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a363f166c70cbf3da43a86832132c7c3cce6656f9d451a45cc7dfe30a0ebbdf1
title: Build and Manage Flows with AI in Your AI App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_ai_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_ai_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ee7853336d8629efc15ef1dcd9b7db3b3b619c51ddc0ce342d76b28c54ad0f
description: Use Claude Code or VS Code to generate, edit, summarize, test, and debug flows in your org. Learn about setup, permissions, and activation.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Build and Manage Flows with AI in Your AI App

Use Claude Code or VS Code to generate, edit, summarize, test, and debug flows in your org. Learn about setup, permissions, and activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Building and managing flows with AI in Claude Code or VS Code is available for standard use at no additional cost in sandbox orgs, scratch orgs, and developer orgs. To help ensure platform stability and fair access for all customers, high-volume usage is subject to future fair use policies. Salesforce will provide at least thirty (30) days’ advance notice before introducing any usage limits or consumption pricing for high-volume usage.

## Overview

Connect Claude Code or VS Code to your Salesforce org so you can build and manage flows without opening Flow Builder. When you're done building or editing a flow in your AI app, review and activate your flow in Flow Builder.

You can generate a record-triggered, screen, autolaunched (no trigger), schedule-triggered, or segment-triggered flow from a natural-language description. You can also edit an existing flow, summarize what an unfamiliar flow does, and test and debug generated flows, all from Claude Code or VS Code.

## Security and Permissions

The AI acts within the connected user's permissions and standard Flow Builder access, so it can do only what the user has permission to do. A user needs the same permissions that Flow Builder requires to view, create, or edit flows.

To build and manage flows in VS Code, a user needs the Agentforce Platform Developer and Admin permission set license (PSL) and the Agentforce Developer and Admin Tools permission set. Using AI to build and manage flows in Claude Code doesn't require extra permissions.

AI can't activate, deactivate, or delete a flow. You have to do those tasks in Flow Builder. Review a flow in Flow Builder before you activate it.

## Setup

To start working with flows in Claude Code, activate the Headless 360 MCP Server for your Salesforce org. From Setup, in the Quick Find box, enter MCP Servers, and then select **MCP Servers**. Search for and select headless-360, and click **Activate**. Learn more in [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.html?d=afx).

To start working with flows in VS Code, install and set up Agentforce Vibes for your Salesforce org. Learn more in [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html).

## How It Works

In your AI app, tell the AI agent what you want to do.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d108429e121">If you want to</th>
          <th class="slds-cell-wrap" scope="col" id="d108429e124">Tell the AI agent</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="If you want to" headers="d108429e121">Generate a flow</td>
          <td class="slds-cell-wrap" data-label="Tell the AI agent" headers="d108429e124">The business outcome that you want. Tell the agent what should start the flow so it
            knows what type of flow to create. The more specific your description, the closer the
            generated flow is to what you need. <p>For examples of instructions you can give the AI agent,
              see <a href="https://help.salesforce.com/s/articleView?id=platform.flow_build_example_einstein_for_flow_instructions.htm&amp;release=264.0.0&amp;type=5" title="Use AI in Flow Builder to create accurate draft flows by providing clear, detailed instructions about your requirements. Base your instructions on example patterns that describe when the flow starts and what actions it should take.">Example
                Instructions for Drafting Flows with AI (Beta)</a>.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="If you want to" headers="d108429e121">Edit an existing flow</td>
          <td class="slds-cell-wrap" data-label="Tell the AI agent" headers="d108429e124">The name of the flow you want to edit. Then, describe the change you want to make. Be as specific as possible. For example, enter
            <kbd>Edit the New Account Processing flow. Send an email to the account owner after you
              create the account’s contacts.</kbd>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="If you want to" headers="d108429e121">Summarize a flow</td>
          <td class="slds-cell-wrap" data-label="Tell the AI agent" headers="d108429e124">The name of the flow you want to summarize. Then, ask the agent to summarize what the
            flow does. When the agent provides the summary, if you want more or less detail, let the agent
            know. The agent creates a new summary.</td>
        </tr>
      </tbody></table>

When you generate or edit a flow, this is what happens:

1. The AI agent generates a plan before changing your org. While planning, the AI agent gathers Salesforce org context, confirms records and fields, and checks security and established best practices.
2. You review and approve the plan.
3. The AI agent makes the requested changes. Before each action, the AI agent tells you what the next step does, so you can decide whether to proceed. A security check runs while the AI agent plans and edits, and warns you about flow best practices and security violations before you save anything.
4. The AI agent creates or edits the flow in Draft status. An AI agent can't activate a flow.
5. You review and test the flow, and then activate it in Flow Builder as a separate, deliberate step.

To complete each step, the AI agent uses one of three types of tools:

- Read-only tools that look at flow metadata or flow run history without changing anything.
- Modifying tools that can generate a flow or edit an existing flow.
- Destructive tools that can delete elements and resources.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Building and managing flows with AI doesn't support groups. Groups organize related flow elements into named, collapsible sections. When the AI agent builds, edits, or summarizes a flow, it doesn't create, edit, or interpret groups.