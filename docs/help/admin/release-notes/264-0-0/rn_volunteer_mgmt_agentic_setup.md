---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16059ab8a37f6f7b715c03e158166475d13fc937af7044fdd0d978718e2f5542
title: Turn On and Configure Volunteer Management with Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_volunteer_mgmt_agentic_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_volunteer_mgmt_agentic_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80feffce86094bacc0f501b2348bf80d40288c91b3c21586a2b79ae1d6380b00
description: AI agents can turn on Volunteer Management, assign permissions sets, configure initiatives, create records, and run day-to-day tasks. Work from the command line or another agent channel. Previously, these tasks required a coordinator or partner working in the Salesforce UI.
products:
  - Cross Cloud
release: "264"
---
# Turn On and Configure Volunteer Management with Agents

AI agents can turn on Volunteer Management, assign permissions sets, configure initiatives, create records, and run day-to-day tasks. Work from the command line or another agent channel. Previously, these tasks required a coordinator or partner working in the Salesforce UI.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Developer, and Agentforce 1 Nonprofit editions where Volunteer Management is enabled.

**When:** Volunteer Management skills are available in the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) beginning the week of October 19, 2026.

**Who:** Users with an Admin profile and an edition that includes a Volunteer Management license can turn on and configure this feature. During setup, Salesforce assigns the Manage Volunteer Data permission set to the Salesforce admin.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note An agent acts with the permissions of the authenticated user and can't exceed them.

**Why:** Use these new agent skills to organize and run Volunteer Management from the command line or any agent channel.

- **industries-volunteermanagementsettings-configure**: This Volunteer Management setup skill turns on the app and assigns the Manage Volunteer Data permission set to the admin. It also creates standard users and sets their permissions.
- **nonprofit-volunteer-management-model-get**: This Volunteer Management data model skill gives the agent a mental model to map your stated intent on the correct objects and fields. The agent uses it to determine which objects and fields require action. It also maps field-level security, object relationships, and the model's design principles. All other Volunteer Management skills reference this one.
- **nonprofit-volunteer-management-structure-generate**: This Volunteer Management structure skill classifies the volunteer program type and determines which Salesforce objects and records to configure. Get a recommended record structure for your programs, including whether you need a Volunteer Initiative hierarchy, reusable positions, shifts, and qualifications. The agent asks how your organization uses volunteers, explains the trade-offs, and creates records only after you confirm the plan.
- **nonprofit-volunteer-management-records-create**: This Volunteer Management skill builds and populates records. Get a recommendation on field priorities, which fields to populate, and which fields are required. Receive guidance for each field before the agent creates records with your input.

**How:** You can use Agentforce Vibes, Claude Code, or another connected agent to set up and configure Volunteer Management. For Agentforce Vibes, no installation is necessary. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code with Salesforce CLI, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

First, connect to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html). Then, describe the org that you want to set up. The coding agent configures the baseline settings. After the agent turns on Volunteer Management and assigns the permission sets, ask the agent to complete tasks so you can use Volunteer Management. For example, ask the agent to:

- Help me build out Volunteer Management
- Help me understand how Volunteer Management objects relate to each other
- Help me plan Volunteer Management
- Add Distribution Center to the LocationType values
- Help me create a volunteer initiative
- Create job positions in my org
- Add five weekly shifts to the {volunteer initiative name} job positions

The agent asks clarifying questions to help you configure and get started with Volunteer Management.