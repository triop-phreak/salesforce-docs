---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ce232f3ea37bd4a84de61fbf5bc089fbac4058bdd28af69d95c62e185791df3
title: Fundraising AI Tools Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_ai_tools_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_ai_tools_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 881f66eedaf51b591b6a941d750211b82aa04052213aeee74e9d107c8bc91a7c
description: Admins and SI partners ask an agent to turn on Fundraising, assign permissions, create a default gift designation, and turn on related features. Work from the command line or another agent channel to go from a blank org to a Fundraising-ready org.
products:
  - Education Cloud
release: "264"
---
# Fundraising AI Tools Considerations

Admins and SI partners ask an agent to turn on Fundraising, assign permissions, create a default gift designation, and turn on related features. Work from the command line or another agent channel to go from a blank org to a Fundraising-ready org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Agentforce 1</strong> Nonprofit editions with a Fundraising license.</td></tr></tbody></table>

Setting up Fundraising involves many dependent steps across Fundraising Settings. Turn on Person Accounts before Fundraising, assign permissions before you create a gift designation, and turn on features in the right order. With headless setup, an agent handles the sequence so you can focus on your fundraising program.

The agent uses one skill, `nonprofit-fundraising-configure`. The skill reads the current state of your org before each step, so you can safely run it again after a pause.

## Scenario

Maria is an SI partner supporting Riverbend Food Alliance, a small nonprofit with 25 staff and no dedicated Salesforce admin. Riverbend wants to record its first gifts in Agentforce for Nonprofit before its year-end campaign.

**The problem:** Setting up Fundraising requires many steps in a strict order across several setup pages. Maria doesn't want to miss a step or turn on features out of sequence.

**The solution:** Maria asks an agent to set up Fundraising. The agent confirms that Person Accounts is on, summarizes its plan, and turns on Fundraising after Maria confirms. It assigns permission sets to Riverbend's users and creates a default gift designation. The agent also turns on Fundraising features and offers optional enhanced features.

**The outcome:** Maria goes from a blank org to a Fundraising-ready org in one conversation. Riverbend's development associate can log the first gift in the Salesforce UI.

## Requirements

- Have an Enterprise, Unlimited, Developer, or Agentforce 1 edition that includes a Fundraising license
- Use a System Administrator profile
- Set up an External Client App (ECA) in your Salesforce org
- Activate a Headless 360 MCP server in your Salesforce org
- Use Claude Code with the Salesforce CLI, or Agentforce Vibes

## Suggested Technology and Experience

Use Claude Code with the Salesforce CLI or Agentforce Vibes connected to your org.

Agentforce Vibes installs, enables, and updates AI skills automatically. Claude Code uses the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) to provide Salesforce-specific skills and org context through Headless 360 MCP Server (Beta).

Connect to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html). Then, ask the agent to set up Fundraising.

Agentic setup is recommended for Salesforce admins and SI partners comfortable navigating Salesforce setup. You don't need prior Fundraising experience. Intermediate-level Salesforce knowledge is helpful.

## Skill Reference

   
| Skill | Description | Availability | Sample Prompt |
| --- | --- | --- | --- |
| nonprofit-fundraising-configure | Checks Person Accounts, turns on Fundraising, assigns permission sets and permission set groups, creates a default gift designation, configures basic settings, turns on Fundraising features, and offers optional enhanced features. | [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) | "Set up Fundraising for my org." |

For Agentforce Vibes, skills load automatically when you authenticate. For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) to access skills through hosted MCP servers.

## What the Skill Sets Up

- **Person Accounts:** The agent checks whether Person Accounts is on. If it's not on, the agent checks if a Business Account record type exists and creates one if it doesn’t. Then the agent completes setting up Person Accounts.
- **Fundraising:** The agent turns on Fundraising and configures Fundraising settings after you confirm.
- **Permissions:** The agent assigns the FundraisingAccess permission set to all active users. It assigns the Fundraising\_Admin permission set group to users with the Admin profile and the Fundraising\_User permission set group to users with the Standard User profile.
- **Default gift designation:** The agent creates one default gift designation named General Fund. You can rename it manually later.
- **Basic settings:** The agent configures gift and recurring gift failure settings.
- **Fundraising features:** The agent turns on Gift Entry Grid, Outreach Source Code Generation, Gift Planning, Gift Agreement, and Philanthropic Research Agent.
- **Optional enhanced features:** The agent offers interest tags, interaction summaries, record alerts, life events, and timeline. Choose all, some, or none.

## Related Documentation

- [Create an External Client App in Your Org](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-eca.html)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Salesforce Skills Repository](https://github.com/forcedotcom/sf-skills/tree/main/skills)
- [Set Up Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_fundraising.htm&release=264.0.0&type=5 "Enable Fundraising, configure user profiles, users, and permissions, and set up key features and automation so users can get started using Fundraising.")
- [Enable and Configure Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_enable_fundraising.htm&release=264.0.0&type=5 "To use Fundraising in your org, turn on Fundraising.")

## Agent Tips

**Recommended prompts**

- "Set up Fundraising for my org."
- "Turn on Fundraising and create a default gift designation."
- "Assign Fundraising permission sets to my users."

**Approvals**

The agent summarizes its plan and asks for your confirmation before it makes changes. It asks for a separate confirmation before it turns on Fundraising, Person Accounts, or Timeline because you can't turn them off. Review each recommendation before you approve it.

**Interaction pattern**

Start with a broad request, such as "Set up Fundraising for my org". The agent checks your org, presents a plan, and waits for your confirmation.

## Design Considerations

- Fundraising requires Person Accounts. If Person Accounts is off, the agent offers to turn it on. If you decline, the agent stops and makes no changes.
- You can't turn off Fundraising, Person Accounts, or Timeline after you turn them on.
- If your org doesn't have a Fundraising license, the agent stops and makes no changes.
- The agent acts with the permissions of the authenticated user and can't exceed them.
- The agent checks the current state of your org before each step, so you can run the skill again without creating duplicates. For example, the agent doesn't create a second default gift designation.
- The agent assigns permissions to active, human users only. It skips integration and service users.
- The agent assigns the FundraisingAccess permission set to all active, human users. The agent also assigns permission set groups by profile: Fundraising\_Admin to users with the System Administrator profile and Fundraising\_User to users with the Standard User profile. Users with custom or cloned profiles don't receive a permission set group. Assign a group to these users manually.
- The agent doesn't change page layouts or Lightning pages. If a feature needs a layout change, such as life events, the agent gives you instructions.
- This skill addresses Fundraising setup. The skill doesn’t create gift records or other Fundraising data after setup.
- The skill is for Agentforce for Nonprofit Fundraising. It doesn't apply to Nonprofit Success Pack (NPSP).