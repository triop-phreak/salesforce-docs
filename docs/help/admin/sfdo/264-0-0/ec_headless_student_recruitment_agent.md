---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff1a9df24de54dff95fe6d63bd4f0fc1779a78fee629eeb49a48a2e7dd55c541
title: Student Recruitment Agent Creation with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_headless_student_recruitment_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_headless_student_recruitment_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8d33b2e8e629f7e88491932c5b48c92379973d685f738f2a7deb95ae5123281
description: A guided session creates a draft Student Recruitment Agent to answer prospective students' admissions questions, capture inquiries, and register them for campus events. When you describe your recruitment process to a coding agent, it turns on platform features, configures permissions and Data 360 grounding, and builds the draft agent for you to finalize and deploy.
products:
  - Education
release: "264"
---
# Student Recruitment Agent Creation with AI Tools

A guided session creates a draft Student Recruitment Agent to answer prospective students' admissions questions, capture inquiries, and register them for campus events. When you describe your recruitment process to a coding agent, it turns on platform features, configures permissions and Data 360 grounding, and builds the draft agent for you to finalize and deploy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

## Scenario

A Salesforce admin at your institution wants to deploy a Student Recruitment Agent to help the admissions team automate repetitive inquiries about programs, applications, and campus visits. Rather than completing dozens of manual configuration steps across multiple setup areas, the admin connects a coding agent to the Headless 360 MCP Server (Beta) and describes the recruitment process. The agent turns on required features, configures permissions and sharing, builds Data 360 grounding, and creates a draft agent in one guided session. The admin then adds content and deploys the agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- Enterprise, Performance, Unlimited, or Developer Edition with Education Cloud, in Lightning Experience
- These licenses and add-ons:
    - Education Cloud
    - Einstein for Education Cloud
    - Data 360
    - Applicable Agentforce add-on licenses
- Education Cloud Full Access permission set. The agent checks for and assigns the required permission sets based on your privileges, so it never grants access that you don't have.
- Education Cloud foundation turned on and Person Accounts turned on. See Education Cloud Org Configuration with AI Tools.
- Data 360 licensed and provisioned in your org. The coding agent uses Data 360 but doesn't provision it.
- A coding agent, such as Agentforce Vibes or Claude Code, connected to the Headless 360 MCP Server (Beta) with access to Education Cloud setup skills. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

## Suggested Technology and Experience

Recommended for Salesforce admins who are comfortable with Setup and with running a coding agent against a connected org. No prior experience with a specific skill is required.

## Related Documentation

- [Student Recruitment Agent for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_agent_student_recruitment_agent.htm&release=264.0.0&type=5 "Help your school assess and recruit new students. The agent can answer questions about your school, programs, and admissions processes. The agent can also help students apply to your school.")
- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)

## Agentic Tips

- Decide which agent type is required before you start. The coding agent configures an agent for unauthenticated users, an agent for authenticated users, or both. Each agent deploys to its own Experience Cloud site.
- Describe your goal in your own words. For example:
    - "The admissions team is getting overwhelmed with prospective student questions. I'd like to set up the Student Recruitment Agent to help handle inquiries about programs, applications, and campus information."
    - "Set up the Student Recruitment Agent for prospective students."
- Approve each change. The agent explains what it's about to do and pauses for your confirmation before it turns on a feature or creates, updates, or deletes a record.
- Plan for grounding content. When the agent reaches knowledge grounding, it offers to draft placeholder articles, asks you to supply your own, or asks you to defer. The agent can't answer well until it has access to published, admissions-relevant knowledge.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- The coding agent creates a draft agent. It doesn't create your admissions data, such as academic terms, programs, or applications, and it doesn't publish knowledge. You add your data and content and finish deployment.
- Plan to complete several steps manually. Review the coding agent's list of follow-up tasks. See [Set Up the Student Recruitment Agent](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_student_recruitment_agent.htm&release=264.0.0&type=5 "Configure the Student Recruitment Agent to answer questions about your school’s learning programs, support programs, application process, and campus information.") for setup details.

## Create the Student Recruitment Agent with a Coding Agent

Describe your recruitment process to a coding agent to create a draft Student Recruitment Agent.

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

Then, create the Student Recruitment Agent.

1. Ask the coding agent to set up the Student Recruitment Agent, and specify whether you want an authenticated agent, unauthenticated agent, or both.
2. Review the report as the agent turns on required platform features and verifies that licenses and permissions are in place.
3. Have the agent configure the required permission sets, sharing, and object access.
4. When prompted, select how to handle knowledge articles while the agent sets up Data 360 grounding.
5. Have the agent create the Student Recruitment Agent in draft.
6. In Salesforce, complete manual steps that the coding agent lists.
7. Add your admissions data and published knowledge, customize the draft agent, and deploy it.