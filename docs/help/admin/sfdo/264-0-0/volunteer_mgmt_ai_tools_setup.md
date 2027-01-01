---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1bd17a75f7a6fb7155624cab6388360033fe635763de5c6bcca1c5dd96bd9e0
title: Volunteer Management AI Tools Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_ai_tools_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_ai_tools_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebc638243f3cfbd9d527234fdfc50d02b1232b3fc0e4e3792aa3865c1c3b7e71
description: Admins and SI partners ask an agent to turn on Volunteer Management, assign permissions, plan a volunteer program structure, and create records. Work from the command line or another agent channel to go from a blank org to an operational volunteer program.
products:
  - Nonprofit
release: "264"
---
# Volunteer Management AI Tools Considerations

Admins and SI partners ask an agent to turn on Volunteer Management, assign permissions, plan a volunteer program structure, and create records. Work from the command line or another agent channel to go from a blank org to an operational volunteer program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Agentforce 1</strong> Nonprofit editions with a Volunteer Management license.</td></tr></tbody></table>

Volunteer Management has a flexible data model that supports any nonprofit's volunteering needs. That flexibility can also be a barrier when you don't know which objects to use, how they connect, or when to introduce complexity. With headless setup, an agent interviews you about your programs and recommends the right configuration. The agent navigates the data model so you can focus on your volunteer programs.

The agent uses four complementary skills. One skill handles org configuration and permissions. Another encodes the data model so the agent understands object relationships and design principles. A third skill interviews you about your programs and recommends a record structure. The fourth skill creates and populates records based on your confirmed plan. See [Volunteer Management AI Skills Reference](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_ai_tools_setup_ref.htm&release=264.0.0&type=5 "Use these skills to set up and configure Volunteer Management by using an AI agent.") for skill details.

## Scenario

Carlos is an SI partner supporting Bridges Community Alliance, a mid-size nonprofit with 50 staff and 200 active volunteers. Bridges runs weekly food distribution events, monthly community clean-ups, and a year-round youth mentoring program. Each program has different volunteer roles, shift patterns, and skill requirements.

**The problem:** Setting up Volunteer Management requires deep familiarity with the object hierarchy, configuration patterns, and data model design principles. Carlos doesn't have that expertise and doesn't want to over-build or under-build the system.

**The solution:** Carlos asks an agent to set up Volunteer Management. The agent enables the module, assigns permissions, and interviews Carlos about each program. For the food distribution, the agent recommends a Volunteer Initiative, Job Positions, and Job Position Shifts. It also recommends a Position template for the reusable Distribution Lead role.

**The outcome:** Carlos goes from a blank org to a fully configured volunteer program. Manual setup steps that took days now take hours. The agent logs every configuration decision and surfaces the remaining manual steps for Carlos.

## Requirements

- Enterprise, Unlimited, Developer, or Agentforce 1 edition
- Nonprofit Cloud which includes a Volunteer Management license
- Admin profile
- Person Accounts enabled (recommended)
- Claude Code with the Salesforce CLI, or Agentforce Vibes

## Suggested Technology and Experience

Use Claude Code with the Salesforce CLI or Agentforce Vibes connected to your org.

Agentforce Vibes installs, enables, and updates AI Skills automatically. Claude Code uses the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) to provide Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

Connect to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html). Then, describe the org that you want to set up. The coding agent configures the baseline settings. After the agent turns on Volunteer Management and assigns the permission sets, ask the agent to complete tasks so you can use Volunteer Management.

These Volunteer Management skills support this use case. See [Volunteer Management AI Skills Reference](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_ai_tools_setup_ref.htm&release=264.0.0&type=5 "Use these skills to set up and configure Volunteer Management by using an AI agent.") for details, parameters, and sample prompts.

   
| Skill | Purpose | Availability | Required |
| --- | --- | --- | --- |
| industries-volunteermanagementsettings-configure | Turns on Volunteer Management and assigns permission sets. | Headless 360 MCP Server (Beta) | Yes |
| nonprofit-volunteer-management-model-get | Provides the agent with a reference model of the Volunteer Management object hierarchy, relationships, and design principles. All other skills reference this one. | Headless 360 MCP Server (Beta) | Yes |
| nonprofit-volunteer-management-structure-generate | Interviews you about your volunteer programs, classifies each program type, and recommends a record structure. | Headless 360 MCP Server (Beta) | Yes |
| nonprofit-volunteer-management-records-create | Creates and populates records based on your confirmed structure. Provides guidance on required and recommended fields. | Headless 360 MCP Server (Beta) | Yes |

Recommended for Salesforce admins and SI partners comfortable navigating Salesforce setup. You don’t need prior Volunteer Management experience. Intermediate-level Salesforce knowledge is helpful.

## Related Documentation

- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Salesforce Skills Repository](https://github.com/forcedotcom/sf-skills/tree/main/skills)
- [Volunteer Management](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_volunteer_management.htm&release=264.0.0&type=5 "Use Volunteer Management to streamline program management, enhance the volunteer experience, track hours, and report metrics. In Experience Cloud, create a portal to post opportunities for volunteers to browse, search, and sign up for volunteer opportunities.")
- [Set Up Volunteer Management](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_set_up_volunteer_management.htm&release=264.0.0&type=5 "Set up Volunteer Management for your organization. Assign permissions, turn on the feature, configure locations and operating hours, and set a default status for job position assignments.")

## Agent Tips

**Recommended prompts**

- "Help me set up Volunteer Management from scratch."
- Add Distribution Center to the LocationType values.
- "I have 3 volunteer programs with different scheduling. Help me structure them correctly."
- "Help me understand how Volunteer Management objects relate to each other."
- "Help me plan Volunteer Management."
- "Create job positions in my org."
- "Add five weekly shifts to the \[volunteer initiative name\] job positions."
- "We need food safety certification as a requirement for our Distribution Lead role."

**Approvals**

The agent asks for your confirmation before enabling features, assigning permissions, or creating records. Review each recommendation before you approve it. The agent recommends a structure and explains the trade-offs. You decide whether to proceed.

**You provide the context**

Describe your volunteer programs, including scheduling patterns, volunteer roles, qualification requirements, locations, and capacity per role. The more detail that you provide, the better the agent's recommendations. You don't need to know Volunteer Management terminology. Describe your programs in your own words.

**Interaction pattern**

Start with a broad request, such as "Help me set up Volunteer Management." The agent asks questions to clarify details about your programs, proposes a structure, and waits for your confirmation before creating records. Work through one program at a time for the best results.

## Design Considerations

- Volunteer Management recommends the use of Person Accounts. If Person Accounts aren't on, the agent recommends turning them on but doesn't block the setup.
- Create recurring shifts individually. The recurrence engine doesn’t fully support Volunteer Management, so the agent creates each shift as a separate record.
- The agent acts with the permissions of the authenticated user and can't exceed them.
- The agent queries existing records before creating ones to avoid duplicates. If your org has Volunteer Management data, the agent accounts for it.
- These skills address Volunteer Management setup and structure. The skills don’t include day-to-day operations such as matching, shift filling, and assignment workflows.
- The skills are for Agentforce for Nonprofit Volunteer Management. They don't apply to Nonprofit Success Pack (NPSP) or Volunteers for Salesforce (V4S).