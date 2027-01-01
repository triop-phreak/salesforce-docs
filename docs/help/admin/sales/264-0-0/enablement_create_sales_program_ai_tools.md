---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 775e32aeee301513fcd41062a56ba99acaf55e63bd20f47b5b9f7523dfa5966d
title: Create a Sales Program with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_create_sales_program_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_create_sales_program_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8415c6be89f723e02dd96b7378f4d7c17cbe390133c066c15125bb371e5e4076
description: A guided session creates a sales onboarding or ramp program for your Salesforce users. Describe the program to a coding agent. The agent creates the content, publishes the program, and enrolls the people you name.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Sales Program with AI Tools

A guided session creates a sales onboarding or ramp program for your Salesforce users. Describe the program to a coding agent. The agent creates the content, publishes the program, and enrolls the people you name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available starting October 31, 2026, with the Enablement add-on. This topic doesn't cover Enablement Lite and partner programs, which use a different setup.</td></tr></tbody></table>

## Scenario

Jordan, an Enablement admin at Northstar Analytics, a fictional company, needs a new class of sales development representatives (SDRs) ready by next Monday. Getting a class ready in the Enablement builder means creating the program, adding exercises, attaching learning content, defining a milestone, publishing, and assigning each person.

Jordan connects a coding agent to the Headless 360 Model Context Protocol (MCP) Server (Beta) and describes the program in one message. The agent checks that Enablement is licensed, offers a template or a from-scratch plan, and waits for Jordan to confirm the plan, the content links, the milestone measure, and the enrollment list. After Jordan approves, the agent builds and publishes the program and enrolls the class. Jordan then opens the published program and confirms the assignees.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_note.png)

Note

Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- Design and Deliver Enablement Programs permission, and a content management system (CMS) authoring permission on the Enablement workspace. Any one CMS authoring permission is enough. The org needs an Enablement permission set license (Enablement, not Enablement Lite). Turning on Enablement creates the Enablement workspace.
- A coding agent, such as Agentforce Vibes or Claude Code, connected to the Headless 360 MCP Server (Beta) with access to the sales program skills. Agentforce Vibes doesn't need a separate installation. Agentforce Vibes installs, turns on, and updates AI Skills automatically. Manage them from the **Skills** page, under **Toolkit**, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

## Suggested Technology and Experience

Creating a sales program with AI tools is for Enablement admins who are comfortable with **Setup** and with running a coding agent against a connected org. No specific model or prior skill experience is required.

## Related Documentation

- [Guidelines for Assembling Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_overview.htm&release=264.0.0&type=5 "With your Enablement measures planned and implemented, and your content ready to go, bring all the ingredients together in Program Builder. Organize your programs appropriately to help users have efficient, enjoyable experiences that help them achieve outcomes and milestones. Write helpful and instructive titles and descriptions for users who take your programs.")
- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)

## Tips for the Coding Agent

- Describe the program in one message. Include the goal, duration, content links, who to enroll, and the start date. For example: "Create a two-week SDR onboarding program. Watch this intro video \[URL\], read the playbook \[URL\], add a milestone for the first qualified meeting, and enroll Priya and Marco starting Monday."
- Review the plan before the agent builds. If you provide only a goal, the agent drafts a starting plan for you to edit. Confirm the plan, the content links, the milestone measure, and who to enroll before the agent publishes the program.
- Approve creation, publishing, and enrollment. Read operations don't need approval. Changes in **Setup** and changes to records do.
- Give the agent real URLs for videos and documents. The agent uses only the videos, documents, and filenames you provide. Never paste credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Limits on Creating a Sales Program

- Creating a sales program with a coding agent creates an internal Enablement program (program type `Enablement`). It doesn't create a partner program or an Enablement Lite program.
- A program can have at most one outcome milestone. Other checkpoints are ordinary milestones, and each milestone needs a real measure and a target. If no measure in the org matches the goal, the agent says so instead of inventing one.
- Publishing makes the program available for enrollment. You can't reverse program status changes after people are enrolled.
- You can't reuse the template structure. Template content isn't copied. You still provide links, or turn content tasks into action items such as shadowing or a role-play.
- Enrollment starts on a weekday, today, or later. A weekend date moves to Monday.
- You can't enroll people who don't have the Enablement user permission.
- When you delete a learning item or a measure, you can't restore it.
- Coaching feedback on a sales call is a separate learning capability. It needs the Einstein for Sales add-on. This task doesn't create it.

## Create a Sales Program with a Coding Agent

Describe a sales program to a coding agent to create the content, publish the program, and enroll users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available starting October 31, 2026, with the Enablement add-on. This topic doesn't cover Enablement Lite and partner programs, which use a different setup.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12082e324">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12082e324 ">To create, publish, and assign a sales program through a coding agent:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12082e324 ">Design and Deliver Enablement Programs</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12082e324 ">To create program content:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12082e324 ">A content management system (CMS) authoring permission on the Enablement workspace</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_note.png)

Note

Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

Before you begin:

- [Prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&type=5&language=en_US) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&type=5&language=en_US) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org. When you register a third-party agent, the app sets up an external client app (ECA) for you. You also get Agentic Security, which helps you identify, scope, and review that agent’s activity. Registration also gives the agent access to Salesforce tools, such as the Salesforce MCP Server and Metadata Grounding MCP, that it needs to work in your org.
- Activate the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_note.png)

Note

For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

Create the sales program in the connected org.

1. Describe the program you want. Include the audience, the goal, the duration, the content, and who should be enrolled.
2. Review the agent's check of the Enablement permission set license, the Design and Deliver Enablement Programs permission, content access, and the Enablement workspace.
    
    If a check fails, the agent stops and tells you what's missing.
3. Choose a template or start from scratch.
    
    You pick the template or the from-scratch plan.
4. Review the plan. Edit the title, tasks, timing, and content and then confirm.
5. Provide any missing content links, and choose a measure when the plan includes a milestone.
6. Approve creation and publishing.
    
    The agent adds the learning content, creates the program, and publishes it.
7. Confirm who to enroll and the start date. If someone is missing the Enablement user permission, approve or decline the agent's offer to assign it.
8. Approve enrollment.
9. Open the published program from the link the agent returns. Confirm that the program is published, the exercises point at your content, and the people you named are enrolled with the start date.

To change the program after people are enrolled, ask the agent to unassign users and unpublish it. After the program is updated and republished, the agent can reassign those users.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_warning.png)

Warning

Unassigning users and unpublishing a program permanently erases all previous progress and reporting data.