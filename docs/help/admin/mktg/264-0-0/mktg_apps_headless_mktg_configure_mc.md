---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5c7ffc7aec98d34549f8f8bb378f97b5a4e3a10da61057f94aea571eb3a552b
title: Configure Marketing Cloud Products with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_configure_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_configure_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 790dff36bd5823dbbb88a0d4fc6e204cc91d9ef8166b2a00b57567b082dae43d
description: To configure Marketing Cloud products and capabilities, use natural-language requests in your preferred AI tool. When you describe your goals to an AI agent, the agent analyzes your org and configures the features that meet your needs.
products:
  - Marketing
release: "264"
---
# Configure Marketing Cloud Products with AI Tools

To configure Marketing Cloud products and capabilities, use natural-language requests in your preferred AI tool. When you describe your goals to an AI agent, the agent analyzes your org and configures the features that meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with access to Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> edition.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Account Engagement editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4686e74">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4686e74 ">To configure Marketing Cloud Next:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4686e74 ">Marketing Admin</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4686e74 ">To configure Marketing Cloud Engagement:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4686e74 ">Marketing Cloud Admin</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4686e74 ">To configure Marketing Cloud Account Engagement:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4686e74 ">Account Engagement Admin</td>

        </tr>
      </tbody>
    </table>

## Scenario

Your company recently adopted Marketing Cloud Next. As an admin, it's your job to set it up. You plan to configure your email and SMS channels and turn on features such as the customer engagement agent, landing pages, and forms. You also need a sandbox environment for testing integrations and configuration changes.

If your org uses other Marketing Cloud products, other steps also apply. For example, if your company previously used Marketing Cloud Engagement and is now exploring agentic marketing with Marketing Cloud Engagement+, you can also connect your customer data from Marketing Cloud Engagement to Data 360. You can then configure rules for deduplicating that data. If your company uses Marketing Cloud Account Engagement, you can also bring that configuration into Marketing Cloud Next.

To meet these goals without completing each setup task manually, you connect an AI agent to the relevant MCP servers and describe the task to complete. The agent evaluates the settings for your orgs, explains features, and turns on features with your approval. When the agent finishes, it lists the remaining setup steps to implement manually.

## Requirements

- An AI agent, such as ChatGPT or Claude Code, connected to the Headless 360 MCP Server.
- The Marketing Admin permission set.
- A sandbox or production org with Marketing Cloud Next enabled.
- To connect Marketing Cloud Engagement data: Data Cloud Architect and Tableau Next Included App Business User roles.

## Suggested Technology and Experience

Recommended for Salesforce admins who are comfortable with Setup, Data 360 configurations, and running an AI agent against a connected org.

## Agentic Tips

- Ask the agent to explain what it plans to do before it changes anything.
- Read each proposed change and accept it only if you agree that it's necessary. Read operations don't require approval, but setup and configuration operations do.
- Some steps, such as registering an SMS brand or verifying a sending domain, require you to work in Setup or with a third party. Ask the agent to pause and list these steps for you.
- Never paste credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Suggested Prompts

Describe the task that you want to complete in your own words, or use the prompts in this table to get started.

 
| To Do This Task... | Use This Prompt... |
| --- | --- |
| Set up Marketing Cloud Next | `Set up Marketing Cloud Next in my org, and walk me through the steps as you do.` |
| Assign marketing users | `Help me assign Marketing Cloud admin and user permissions to my team.` |
| Configure email | `Configure email as a channel for Marketing Cloud Next.` |
| Configure SMS | `Configure SMS as a channel for Marketing Cloud Next, including its consent settings. Walk me through registering my brand and my SMS sending code, and list the steps I have to complete myself.` |
| Enable pages and forms | `Turn on landing pages and forms in Marketing Cloud Next. Set up the site that they publish to, assign the permissions that my marketers need, and walk me through the steps as you do.` |
| Set up Marketing Cloud Next with Marketing Cloud Engagement+ | `I already have Marketing Cloud Engagement and just got Marketing Cloud Next. Configure Marketing Cloud Next for my org, and walk me through the steps as you do.` |
| Set up Marketing Cloud Account Engagement for Marketing Cloud Next | `I already have Marketing Cloud Account Engagement and just got Marketing Cloud Next. Configure Marketing Cloud Next for my org, and walk me through the steps as you do.` |

#### See Also

- [_Salesforce Help_: Getting Started with Marketing Cloud Next Setup](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&language=en_US)
- [_Salesforce Help_: Sandbox Testing for Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_sandbox_prereq.htm&language=en_US)
- [_Salesforce Help_: Get Started with Marketing Cloud Engagement+](https://help.salesforce.com/s/articleView?id=mktg.mke_learning_map.htm&language=en_US)
- [_Salesforce Developers_: MCP Server for Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/mce-mcp/guide/mce-mcp.html)
- [_Salesforce Developers_: Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [_Salesforce Developers_: Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)