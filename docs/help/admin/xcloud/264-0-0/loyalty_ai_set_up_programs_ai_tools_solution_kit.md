---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b215ded1758cef457a2e552d375ce329cf1f2575dd3eaaf0eee714ed6f56eda
title: Set Up Loyalty Programs with AI Tools (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_ai_set_up_programs_ai_tools_solution_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_set_up_programs_ai_tools_solution_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16e61f906f30e04f341205a09274889cc992d50209cc256a42c1545eadace38
description: Describe your loyalty program in plain language to an AI agent, and headless setup creates and activates a brand-new program in Loyalty Management. Loyalty program managers and marketing managers answer business questions instead of creating records one setup page at a time. The AI tool creates your loyalty program, a tier model and its qualifying-point currency, tier assessment rules, redeemable currencies, accrual and redemption activities, and tier benefits.
products:
  - Loyalty Management
release: "264"
---
# Set Up Loyalty Programs with AI Tools (Beta)

Describe your loyalty program in plain language to an AI agent, and headless setup creates and activates a brand-new program in Loyalty Management. Loyalty program managers and marketing managers answer business questions instead of creating records one setup page at a time. The AI tool creates your loyalty program, a tier model and its qualifying-point currency, tier assessment rules, redeemable currencies, accrual and redemption activities, and tier benefits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

Creating a loyalty program involves setting up several related elements, such as program, qualifying currencies, and tiers, in a specific order. With a headless setup, the AI tool checks your access first. It then asks one business question at a time, such as what to call your tiers or when your points expire, and creates and activates each record as you answer. You don't have to know the setup sequence before you begin. The workflow supports loyalty programs for individual customers (B2C) and for business partners (B2B).

## Scenario

Carlos, a loyalty program manager at NTO, is launching the NTO Insider loyalty program, but he's never set one up in Salesforce and doesn't know what steps are involved. He asks an AI agent to guide him. The agent explains each choice, such as the tier model and when points expire, then creates tiers, currencies, and journal subtypes based on his answers. Setup becomes a guided conversation that ends with NTO Insider active, and Carlos keeps the business decisions while the agent handles the records.

## Requirements

Before you start, confirm that your org meets these requirements:

- Agent: An agent, such as Agentforce Vibes or Claude Code, connected to your org through the Salesforce CLI and to the Headless 360 MCP Server (beta).
- Permissions: Loyalty Management permission set
- Benefits spreadsheet (Optional): A spreadsheet file that maps each benefit to the tiers that receive it

## Suggested Technology and Experience

Use an AI tool that connects to your Salesforce org. We tested the full setup in Claude Code and Agentforce Vibes.

This workflow is for program managers or marketers who set up loyalty programs. The AI tool asks the business questions and explains each step, so you don't need prior loyalty program setup experience in Salesforce.

## Related Developer and Help Documentation

These topics support the guided loyalty program setup.

- [Create a Loyalty Program by Using Simplified Setup](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_program_simplified_setup.htm&release=264.0.0&type=5 "Configure and activate your loyalty program in a few easy steps. The simplified setup enables program managers to create a loyalty program, and add redeemable currencies, define tier groups and tiers, map benefits, and track eligible activities.")
- [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-api-overview.html)
- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide)
- [Salesforce Development Plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)
- [Get Started with Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-get-started.html)

## Agentic Tips

Use these tips to get reliable results when you set up a loyalty program with an AI tool.

- **Interaction pattern:** The AI tool checks your permissions first. It then asks one business question at a time and then creates and activates each component after you answer. Review the summary at the end to verify what the AI tool created.
- **Context to provide:** Decide on your program's business rules before you start, such as tier names and point thresholds, when tiers reset, when redeemable points expire, how members earn and spend points, and which benefits each tier gets.

- **[Create and Activate a Loyalty Program in a Guided Conversation](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_set_up_programs_ai_tools_solution_kit.htm&release=264.0.0&type=5)**  
    Describe your program to an AI tool and answer its questions to create and activate your loyalty program.

## Create and Activate a Loyalty Program in a Guided Conversation

Describe your program to an AI tool and answer its questions to create and activate your loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions that have Loyalty Management enabled.</td></tr></tbody></table>

The AI tool sets up the program in multiple stages, and each stage builds on the one before it. Start with one prompt and answer the AI tool's questions as it goes, or give the AI tool a prompt for each stage. The sample prompts use the fictional company Northern Trail Outfitters (NTO). Replace the names and values with your own.

1. Start the conversation with your AI tool.
    
    For example, enter: I want to set up a brand-new loyalty program — I've never done this in Salesforce and don't know the steps. Can you guide me through the whole thing?
    
    The AI tool verifies your administrative access and then guides you through each stage.
2. Name your program.
    
    For example: Let's start — call the program NTO Insider.
    
    The AI tool validates your permissions and creates an active loyalty program named NTO Insider.
3. Set up your tiers and the qualifying-point currency that members earn to reach higher tiers and unlock more benefits.
    
    For example: Set up tiers — call the group 'Status Tier Group', track status with Tier Points, make it primary, reset yearly on Jan 1, and keep a tier valid for 1 year. Use Silver (0 pts), Gold (1,000 pts), and Platinum (2,500 pts).
    
    The AI tool creates a primary tier group that resets yearly, a qualifying-point currency called Tier Points, and three active tiers: Silver, Gold, and Platinum. The AI tool also automatically creates the tier assessment process and process rules.
4. Set up the redeemable currency that members can earn and spend.
    
    For example: Now set up the points members actually redeem — call them NTO Coins, expiring 12 months after a member's last activity.
    
    The AI tool creates an active redeemable currency called NTO Coins. Points expire 12 months after a member's last activity.
5. Set up the activities that members use to earn and spend points.
    
    For example: We need Purchase and Referral as ways to earn points, and Voucher Redemption as a way to spend them.
    
    The AI tool sets up Purchase and Referral as accrual activities and Voucher Redemption as a redemption activity.
6. Set up tier benefits.
    
    For example: Gold and Platinum members get Free Shipping; Platinum-only gets Extended Return Period (15 Days). Group them under 'Member Exclusives'.
    
    The AI tool creates a Member Exclusives group of benefits and maps them to tiers. Gold and Platinum members get Free Shipping, and Platinum members also get Extended Return Period (15 Days).

When setup is complete, the AI tool summarizes what it created. For the NTO example, the summary confirms that NTO Insider is active with three tiers, two active currencies, earn and spend activities, and tier-mapped benefits. This table shows the summary for each component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75265e392">Component</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75265e395">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e392 ">Loyalty program</td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e395 ">NTO Insider, created and active</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e392 ">Tier</td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e395 ">Three tiers: Silver, Gold, and Platinum</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e392 ">Currencies</td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e395 ">Two active currencies: Tier Points and NTO Coins</td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e392 ">Journal subtypes</td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e395 ">
                  <p>Accrual: Purchase and Referral</p>
                  <p style="margin-bottom:0;">Redemption: Voucher Redemption</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e392 ">Tier benefits</td>

                <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d75265e395 ">Free Shipping and Extended Return Period (15 Days), mapped to tiers and
                  active</td>

              </tr>
            </tbody>
          </table>

To review or change the program manually, see [Create a Loyalty Program by Using Simplified Setup](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_create_program_simplified_setup.htm&release=264.0.0&type=5 "Configure and activate your loyalty program in a few easy steps. The simplified setup enables program managers to create a loyalty program, and add redeemable currencies, define tier groups and tiers, map benefits, and track eligible activities.").