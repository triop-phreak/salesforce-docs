---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4599d927355e4620894bd9f09145f58a05661b619f39e8992bc2a6267e1c30c
title: Education Cloud Org Configuration with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_headless_edu_org_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_headless_edu_org_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a1d0b56178ff6fabfad72ffdde78be1f5593530ca5dcff915cf9a2f69c47910
description: A guided session sets up a foundation for your Education Cloud org. Describe your institution's goals to a coding agent. The agent analyzes your org and turns on domain features that meet your priorities, such as Student Success, Academic Operations, or Recruitment and Admissions.
products:
  - Education
release: "264"
---
# Education Cloud Org Configuration with AI Tools

A guided session sets up a foundation for your Education Cloud org. Describe your institution's goals to a coding agent. The agent analyzes your org and turns on domain features that meet your priorities, such as Student Success, Academic Operations, or Recruitment and Admissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

## Scenario

A Salesforce admin at your institution wants to lay a foundation for Education Cloud teams by turning on the right domains and dependent features. To accomplish that without navigating multiple complex setup steps manually, the admin connects a coding agent to the Headless 360 MCP Server (Beta) and describes the institution's priorities. The coding agent evaluates org settings, explains features, and turns on the selected domains with admin approval. It then lists any remaining manual setup steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

## Requirements

- Education Cloud Full Access permission set. The agent checks for and assigns the required permission sets based on your privileges, so it never grants access that you don't have.
- A coding agent, such as Agentforce Vibes or Claude Code, connected to the Headless 360 MCP Server (Beta) with access to Education Cloud setup skills. For Agentforce Vibes, no installation is required. Agentforce Vibes installs, enables, and updates AI Skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.

## Suggested Technology and Experience

Recommended for Salesforce admins who are comfortable with Setup and with running a coding agent against a connected org. No prior experience with a specific skill is required.

## Related Documentation

- [Set Up Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_education_cloud_2.htm&release=264.0.0&type=5 "Use the guided setup to turn on Education Cloud for your org, and then configure apps and features. Make sure that you assign the Education Cloud Full Access permission set to yourself, as the admin.")
- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Set up Education Cloud for our student success team."
    - "I want to configure Recruitment and Admissions and Academic Operations for our college."
    - "What Education Cloud features do I need to support advising and care plans?"
- Have the agent explain before it acts. The agent describes what each feature does and lists a domain's sub-features. You decide which to include before anything changes.
- Approve each change. The agent pauses for your confirmation before configuring a feature. Read operations require no approval, but setup and configuration do.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Design Considerations

- Some actions are irreversible. For example, when you turn on the Education Cloud foundation, Person Accounts, and domains, they can't be turned off. The agent alerts you before each of these steps and turns them on only after you confirm.
- Person Accounts requires manual setup. The agent tells you when to perform this step in Setup and verifies it afterward.
- Some dependent features require manual configuration. The agent configures automated features and lists any manual follow-up tasks in the summary.
- The agent configures native Education Cloud features. It doesn't create custom objects or fields, deploy packages, or migrate data.

## Set Up Education Cloud with a Coding Agent

Describe your institution's priorities to a coding agent to turn on the right Education Cloud domains and features.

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

Then, configure Education Cloud.

1. Describe which domains or capabilities you want to set up.
2. Review the report as the agent checks your org's edition, license, and current settings.
3. Approve turning on the Education Cloud foundation, and confirm any irreversible steps when prompted.
4. When prompted by the agent, turn on Person Accounts in Setup, and then have the agent verify the change.
5. Select which domains and dependent features to turn on from the agent's list.
6. Approve each feature and verify the confirmation.
7. Complete any manual follow-up steps reported in the agent's summary.