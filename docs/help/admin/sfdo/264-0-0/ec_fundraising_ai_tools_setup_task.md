---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f59bea6674b5a120f17231334a9840eb394eb78e3d4a6dbf5e4ff07a979f07a
title: Set Up Fundraising with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_ai_tools_setup_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_ai_tools_setup_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7485b4199082b07fe31b258f3da955ba5db53066b6ba406322278aa61dff0995
description: Use these steps to set up Fundraising by using Claude Code or Agentforce Vibes.
products:
  - Education Cloud
release: "264"
---
# Set Up Fundraising with AI Tools

Use these steps to set up Fundraising by using Claude Code or Agentforce Vibes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Agentforce 1</strong> Nonprofit editions with a Fundraising license.</td></tr></tbody></table>

User Permissions Needed  
| Permission | Purpose |
| --- | --- |
| System Administrator profile (or equivalent permissions to manage users, permission sets, profiles, and org settings) | To turn on and configure Fundraising |

Before you begin, confirm that you have:

- An org with Enterprise, Unlimited, Developer, or Agentforce 1 edition and a Nonprofit Cloud or Education Cloud license with Fundraising
- Claude Code with the Salesforce CLI installed, or access to Agentforce Vibes
- A System Administrator profile. The agent runs with your permissions, so it can’t set up Fundraising if you don’t have this profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Try out Fundraising in a sandbox before you turn it on in your Salesforce org. After you turn on Fundraising, you can't turn it off.

The agent uses the nonprofit-fundraising-configure skill to guide you through setup. First, the agent turns on Person Accounts, if necessary, and checks for your Fundraising license. The agent then presents a plan and asks you to confirm it. After confirmation, the agent turns on Fundraising, assigns permissions, creates a default gift designation, and turns on Fundraising features.

1. Connect your agent to your Salesforce org.
    
    - **For Claude Code:** Install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.
    - **For Agentforce Vibes:** Authenticate to your org. Agentforce Vibes installs, enables, and updates AI skills automatically. You can manage them from the Skills page, under Toolkit, in Agentforce Vibes.
2. Connect to the [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

Start Setup

1. Ask the agent to set up Fundraising.
    
    For example: "Set up Fundraising for my org."
    
    The agent checks whether Person Accounts is on and confirms that your org has a Fundraising license. If you don’t have a Fundraising license, the agent takes no further action. If you do have a Fundraising license, the agent then finds the Fundraising permission sets and permission set groups.

Confirm the Plan

1. Review the agent's plan.
    
    The plan summarizes turning on Person Accounts (if it’s off), the permission set and permission set group assignments, the default gift designation, settings, and Fundraising features that the agent turns on.
    
    Turning on Person Accounts is permanent and affects the whole org. If you decline, the agent stops and makes no changes.
2. Confirm that the agent can turn on Fundraising.
    
    The agent asks for a separate confirmation because you can't turn off Fundraising after you turn it on. If you decline, the agent stops and makes no changes.
3. Confirm the rest of the plan.
    
    The agent creates the Business Account record type and turns on Person Accounts, if needed. Next, it turns on Fundraising and assigns FundraisingAccess to all active human users. It assigns the Fundraising\_Admin permission set group to users with the Admin profile. It assigns the Fundraising\_User permission set group to users with the Standard User profile. Then the agent creates the default gift designation, configures basic settings, and turns on Fundraising features.

Choose Optional Enhanced Features

1. When the agent offers optional enhanced features, choose all, some, or none.
    
    The agent offers interest tags, interaction summaries, record alerts, life events, and timeline in one combined question. The agent asks for a separate confirmation before it turns on Timeline because you can't turn it off.

Verify the Results

1. Review the agent's summary.
    
    The agent reads your org settings again to verify each change. It shows a summary table of what it set up, what it skipped, and any step that needs your attention.

Fundraising is on, users have Fundraising permissions, and your org has a default gift designation.

To verify your setup, from Setup, in the Quick Find box, enter Fundraising, and then select **Fundraising Settings**. Confirm that Fundraising is on. Then, assign permission set groups manually to users with custom profiles. Ask the agent to summarize what it configured if you need a consolidated view.

To continue setup, see [Set Up Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_fundraising.htm&release=264.0.0&type=5 "Enable Fundraising, configure user profiles, users, and permissions, and set up key features and automation so users can get started using Fundraising.").