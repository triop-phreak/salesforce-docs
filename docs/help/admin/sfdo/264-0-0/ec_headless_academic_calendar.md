---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d4e93d328d1bd8331acacd5dc516402e642fb6bf1c7b017b9e27617fd73c3b7
title: Academic Calendar Setup with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_headless_academic_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_headless_academic_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 637d67f60a9ad74d92a5de0a780121ee28e1b917476ac976450fa7c40148576a
description: A guided session builds an academic calendar for your institution, including terms, registration windows, and add and drop deadlines. When you describe your calendar dates or provide a source file to a coding agent, the agent validates the dates and creates the academic year, term, and session records. This foundation supports registration, enrollment, and student communications.
products:
  - Education
release: "264"
---
# Academic Calendar Setup with AI Tools

A guided session builds an academic calendar for your institution, including terms, registration windows, and add and drop deadlines. When you describe your calendar dates or provide a source file to a coding agent, the agent validates the dates and creates the academic year, term, and session records. This foundation supports registration, enrollment, and student communications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

## Scenario

A Salesforce admin at your institution wants to set up the academic calendar before advising and registration open. To avoid entering every year, term, and session by hand, the admin connects a coding agent to the Headless 360 MCP Server (Beta) and provides a spreadsheet with key dates. The agent validates the dates and proposes a schedule for review. After the admin approves, the agent creates the academic year, term, and session records with registration windows and deadlines. This validated calendar prepares the org for enrollment and student communications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- Education Cloud Full Access permission set. The agent checks for and assigns the required permission sets based on your privileges, so it never grants access that you don't have.
- A coding agent, such as Agentforce Vibes or Claude Code, connected to the Headless 360 MCP Server (Beta) with access to Education Cloud setup skills. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

## Suggested Technology and Experience

Recommended for Salesforce admins who are comfortable with Setup and with running a coding agent against a connected org. No prior experience with a specific skill is required.

## Related Documentation

- [Model Your Academic Calendar](https://help.salesforce.com/s/articleView?id=sfdo.ec_model_your_academic_calendar.htm&release=264.0.0&type=5 "Use Education Cloud objects to model your academic year, terms, and sessions.")
- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Create our academic calendar for next year."
    - "Set up a semester system with Fall, Spring, and Summer terms and two Summer sessions."
    - "Here's our calendar spreadsheet. Add the terms, sessions, and registration windows."
- Specify your calendar system. Describe to the agent whether you run a semester, quarter, or trimester system so that it creates the right terms.
- Provide complete dates. To help the agent validate the calendar, specify term start and end dates, registration open dates, and add and drop deadlines. The agent converts relative dates, such as "next Fall," to specific dates before creating records.
- Review the proposed calendar before you approve. The agent shows the full structure and identifies any overlaps or conflicts. Confirm intentional overlaps, such as summer sessions, when prompted.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- The agent validates dates before creating records. It checks that term dates are consistent and that the year spans its terms. It also checks that registration opens before classes start and that deadlines fall within term bounds. If a date fails validation, the agent stops and asks you to correct it.
- Add and drop deadlines apply to sessions. Terms don't carry an add and drop date. If your input includes a term-level deadline without sessions, the agent asks how to place the deadline rather than omitting it.
- The agent creates calendar records only. It builds the academic year, terms, and sessions with their windows and deadlines. It doesn't schedule courses, create course offerings, or set up institutional accounts or campuses.
- Spot-check after setup. Ask the agent to show a term or full calendar range to confirm what it created.

## Build Your Academic Calendar with a Coding Agent

Describe your key dates to a coding agent to create the academic year, term, and session records with registration windows and deadlines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To run setup skills through a coding agent: | Education Cloud Full Access |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

Before you start:

- [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html) for the Salesforce Hosted MCP Servers, including an External Client App with the `mcp_api` scope.
- Activate the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents.](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

Then, build your academic calendar.

1. Instruct the agent to create your academic calendar, and specify whether you use a semester, quarter, or trimester system.
2. Provide your dates as a spreadsheet, CSV, PDF, or description, or enter them when prompted.
3. Have the agent validate the dates, and correct any dates that it identifies.
4. Review the proposed year, terms, and sessions, and confirm any overlaps the agent identifies.
5. Approve the calendar, and have the agent create the linked records.
6. Review the agent's summary, and spot-check a term or the full calendar in Salesforce.