---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35407d55bf01b0e95459fa68ee50e344610df73d55a24009ba15b72589818bbc
title: Volunteer Management AI Skills Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_ai_tools_setup_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_ai_tools_setup_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa880d39bee9a447bd21ac16062d160d2a3f4577834660a5ac965c48e65ea05
description: Use these skills to set up and configure Volunteer Management by using an AI agent.
products:
  - Nonprofit
release: "264"
---
# Volunteer Management AI Skills Reference

Use these skills to set up and configure Volunteer Management by using an AI agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Agentforce 1</strong> Nonprofit editions with a Volunteer Management license.</td></tr></tbody></table>

   
| Skill | Description | Availability | Sample Prompt |
| --- | --- | --- | --- |
| industries-volunteermanagementsettings-configure | Turns on the Volunteer Management module and assigns the Manage Volunteer Data permission set to admin and standard users. | [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) | "Set up Volunteer Management for my org." |
| nonprofit-volunteer-management-model-get | Provides the agent with a reference model of the Volunteer Management object hierarchy. Encodes object purposes, object relationships, field-level security, and design principles such as "start simple." Maps how user intent translates to the correct objects and fields. All other Volunteer Management skills reference this one. | [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) | "Help me understand how Volunteer Management objects relate to each other." |
| nonprofit-volunteer-management-structure-generate | Interviews you about your volunteer programs and classifies each program type. Asks about scheduling, roles, skill requirements, capacity, and locations. Recommends a record structure including whether you need a Volunteer Initiative hierarchy, reusable Position templates, shifts, and qualifications. Explains the trade-offs and waits for your confirmation before proceeding. | [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) | "I have 3 volunteer programs with different scheduling. Help me structure them correctly." |
| nonprofit-volunteer-management-records-create | Creates and populates records based on your confirmed structure plan. Classifies fields by importance and identifies which fields are required. Provides guidance for each field before creating records with your input. Creates records in the correct dependency order. | [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) | "Create the records for my weekly food distribution program." |

## Skill Availability

All Volunteer Management skills are available through the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

For Agentforce Vibes, skills load automatically when you authenticate. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) to access skills through hosted MCP servers.

## Objects Created

Depending on your program structure, the agent can create records for the these Volunteer Management objects.

- **Competency:** Skills or certifications that volunteers can hold, such as food safety certification or CPR training.
- **Volunteer Initiative:** A container for volunteer programs. Programs can be organized in a parent-child hierarchy for programs with multiple sub-programs.
- **Position:** A reusable template for volunteer roles that appear across multiple programs or locations, such as a Distribution Lead.
- **Job Position:** A specific role within a Volunteer Initiative, with defined capacity and optional qualification requirements.
- **Job Position Shift:** A time-bound assignment block within a Job Position, such as a Saturday 7 AM to 10 AM setup shift.
- **Position Qualification / Job Position Qualification:** Links a Competency to a Position or Job Position to define the qualifications volunteers need for that role.