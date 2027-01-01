---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60033ba1994e361e825be8260ec074a3701a35cf2c438a0c5ea8a4a32077d709
title: Manage Loyalty Vouchers, Games, and Badges with AI Tools (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_ai_manage_experience_solution_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_manage_experience_solution_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 343c6d1077021d4b9e1fd893627127b2441bf990f35db2ecd17d4d4eeb0ee178
description: Keep loyalty members engaged with vouchers, interactive games, and milestone badges. Describe what you want to an AI agent, and headless setup creates and activates the voucher definitions, games and game rewards, and badges in your loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Manage Loyalty Vouchers, Games, and Badges with AI Tools (Beta)

Keep loyalty members engaged with vouchers, interactive games, and milestone badges. Describe what you want to an AI agent, and headless setup creates and activates the voucher definitions, games and game rewards, and badges in your loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

You can enrich your loyalty program in these ways. Because each configuration is independent, you can create these in any sequence.

- Voucher definitions: Create customizable discount, fixed-value, or product or service vouchers with automatically generated claim codes.
- Games: Build interactive spin-the-wheel or scratchcard games with flexible reward options.
- Badges: Design badges that are awarded to celebrate member achievements.

Before you create these, set up the loyalty program, see [Set Up Loyalty Programs with AI Tools (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_set_up_programs_ai_tools_solution_kit.htm&release=264.0.0&type=5 "Describe your loyalty program in plain language to an AI agent, and headless setup creates and activates a brand-new program in Loyalty Management. Loyalty program managers and marketing managers answer business questions instead of creating records one setup page at a time. The AI tool creates your loyalty program, a tier model and its qualifying-point currency, tier assessment rules, redeemable currencies, accrual and redemption activities, and tier benefits.").

## Scenario

Carlos, a loyalty program manager at NTO, creates seasonal vouchers, interactive games, and milestone badges to keep members engaged. Manual setup takes time because he has to create and link several records with exact values. Instead, he describes what he wants to an AI tool, and the agent builds and activates the Loyalty Management records for him.

## Requirements

- **Agent:** An agent, such as Agentforce Vibes or Claude Code, connected to your org through the Salesforce CLI and to the Headless 360 MCP Server (beta).
- **Permissions:** Loyalty Management permission set
- **Prerequisites:** An active loyalty program already exists in the org.

## Suggested Technology and Experience

Use an AI tool that connects to your Salesforce org. We tested the full setup path in Claude Code and Agentforce Vibes.

This workflow is designed for loyalty program managers who can describe what they want in plain language. They don't need any prior experience with Loyalty Management.

## Related Developer/Help Documentation

- [Vouchers](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_intro.htm&release=264.0.0&type=5 "Vouchers are offered to customers and loyalty program members as rewards for engaging with the brand and as compensation for service recovery actions. Your company and its loyalty programs can offer different types of vouchers based on your business requirements. You can also choose from a range of different options for how vouchers are issued to customers and members.")
- [Offer Games to Members](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_games.htm&release=264.0.0&type=5 "Brands can keep its customers and loyalty program members engaged by offering them games as rewards. Use games to reward purchase-specific activities such as placing an order and non-purchase activities such as completing a survey.")
- [Member Badges](https://help.salesforce.com/s/articleView?id=xcloud.member_badges.htm&release=264.0.0&type=5 "Assign badges to members based on members’ interaction with your loyalty program. You can assign badges to recognize member milestones or other specific activities.")
- [Loyalty Management Developer Guide](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-api-overview.html)
- [Developer Guide: Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html)
- [Agentforce Vibes Overview](https://developer.salesforce.com/docs/platform/agentforcevibes/guide)

## Agentic Tips

- **Recommended prompts:** Describe what you want in plain language and include the specifics that matter: the name, value, timing, and status you want the record to have. See the example prompt in each of the three task topics linked below.
- **Context to provide:** The specific values that define the record you want—for example, voucher type, discount value, code prefix, and expiration period; or game segment names, rewards, and win probabilities; or badge validity duration and unit.
- **Confirmation:** When a configuration has multiple parts, such as a multi-reward game, the agent asks clarifying questions before creating any records. Provide the missing details, then review the confirmation that the record was created and is active.

## Design Considerations

- **Each act is independent.** You can configure any number of vouchers, games, and badges in any order. Each configuration stands on its own and doesn't require the others to be complete first. However, if you want a game to award a voucher, create the voucher before setting up the game.
- **Game rewards support vouchers, points, custom rewards, and no-reward outcomes.** Rewards in a spin-the-wheel game can be linked to an existing voucher definition, a point currency, a custom reward, or a no-reward outcome. Other benefits, such as free shipping, can't be game rewards.
- **Name all game reward slots.** Because unnamed slots cause system errors, assign names to all game rewards.
- **Confirm voucher expiration type.** Vouchers can expire on a specific date or after a specific period from the voucher's effective date, for example, 30 days. Specify the required model when describing the voucher to the agent.

- **[Create a Reward Voucher in a Guided Conversation](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_manage_experience_solution_kit.htm&release=264.0.0&type=5)**  
    Describe a reward voucher to an AI agent, and headless setup creates and activates the voucher definition, including auto-generated claim codes. Provide details such as name, discount type, value, validity period, and code-generation rules.
- **[Create a Loyalty Program Badge in a Guided Conversation](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_manage_experience_solution_kit.htm&release=264.0.0&type=5)**  
    Describe a milestone badge—including name, start date, and validity duration—to an AI agent, and headless setup creates and activates it in your loyalty program.
- **[Set Up an Interactive Game in a Guided Conversation](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_manage_experience_solution_kit.htm&release=264.0.0&type=5)**  
    Describe a spin-the-wheel or scratchcard game to an AI agent, and headless setup creates and activates the game and all its rewards in one step.

## Create a Reward Voucher in a Guided Conversation

Describe a reward voucher to an AI agent, and headless setup creates and activates the voucher definition, including auto-generated claim codes. Provide details such as name, discount type, value, validity period, and code-generation rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19732e352">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e352 ">To create a voucher definition:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e352 ">
                  <p>Loyalty Management permission set</p>
                  <p>AND </p>
                  <p style="margin-bottom:0;">Manage Loyalty Programs permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

1. In your AI tool, describe the voucher you want to create. Include the name, discount type (Discount Percentage, Fixed Amount, or Product or Service), discount value, start date, and expiration.
    
    Example prompt: Set up a 20%-off apparel voucher, valid 30 days, with auto-generated codes prefixed SUMMER20, and make it active.
    
    Include as many specifics as you have.
2. If the agent asks clarifying questions—for example, to confirm the expiration type, the code length, or which loyalty program the voucher belongs to—provide the missing details.
    
    The agent resolves available programs in your org by querying it and presents the options. You don't need to know the program's record ID.
3. When the agent reads back the voucher configuration, review it carefully. If anything is incorrect, correct it in chat.
    
    Example prompt: Change the expiration to 45 days, not 30.
4. When the configuration is correct, confirm that the agent should create and activate the record.
    
    Example prompt: Yes, create it and make it active.
    
    The agent creates the VoucherDefinition record and sets its Status to Active.

To learn how to see the voucher in your org, see [Add Your Company’s Voucher Definitions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_vouchers_definition.htm&release=264.0.0&type=5 "Voucher definitions are templates that are used to issue vouchers. You set up a voucher definition one time and then use the voucher definition to issue vouchers on demand or by configuring flows and loyalty program rules. Based on your requirements, createas many voucher definitions as needed and use each of them for different purposes.").

## Create a Loyalty Program Badge in a Guided Conversation

Describe a milestone badge—including name, start date, and validity duration—to an AI agent, and headless setup creates and activates it in your loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19732e527">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e527 ">To create a badge:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e527 ">Loyalty Management</td>

              </tr>
            </tbody>
          </table>

Use this task when you want to create a digital recognition badge that you can award to members who reach a milestone. A LoyaltyProgramBadge record defines the badge's status, the date it becomes available, and how long it remains valid after it is granted to a member. Creating the badge definition and assigning it to a specific member are separate actions. This task covers only creating the badge definition.

1. Open your AI tool and describe the badge you want to create. Include the name, start date, and validity duration.
    
    Example prompt: Create a milestone badge called Urban Trailblazer, active today, expiring 6 months after it's assigned to a member.
2. If the agent asks clarifying questions—for example, to confirm the validity unit (days or months) or which loyalty program the badge belongs to—provide the missing details.
    
    The agent resolves available programs in your org by querying it and presents the options. You don't need to know the program's record ID.
3. When the agent reads back the badge configuration, review it carefully. If you need to change anything, correct it in chat.
    
    Example prompt: Change the validity to 3 months, not 6.
4. When the configuration is correct, confirm that the agent should create and activate the record.
    
    Example prompt: Yes, create it and make it active.
    
    The agent creates the LoyaltyProgramBadge record and sets its Status to Active.

To learn how to see the badge in your org, see [Member Badges](https://help.salesforce.com/s/articleView?id=xcloud.member_badges.htm&release=264.0.0&type=5 "Assign badges to members based on members’ interaction with your loyalty program. You can assign badges to recognize member milestones or other specific activities.").

## Set Up an Interactive Game in a Guided Conversation

Describe a spin-the-wheel or scratchcard game to an AI agent, and headless setup creates and activates the game and all its rewards in one step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19732e682">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e682 ">To set up a game:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e682 ">
                  <p>Loyalty Management</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Edit access on Game Definition</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e682 ">To set up create game rewards:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19732e682 ">
                  <p>Loyalty Management</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Edit access on Game Reward</p>
                </td>

              </tr>
            </tbody>
          </table>

Use this task when you want to create an interactive game, such as a spin the wheel or scratchcard, that members can play. A GameDefinition specifies the game type, start and end dates, and how long members have to play a game after assignment. Each GameReward within the definition maps to a specific reward, such as a voucher, points, a custom reward, or no reward, and sets win probability and an optional maximum count for that outcome.

Before you start:

- Confirm all reward names before describing the game. Names must be assigned to all rewards before the game is created. Unnamed rewards cause system errors.
- If you want a game reward slot to award an existing voucher, complete [Create a Reward Voucher](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_manage_experience_solution_kit.htm&release=264.0.0&type=5 "Describe a reward voucher to an AI agent, and headless setup creates and activates the voucher definition, including auto-generated claim codes. Provide details such as name, discount type, value, validity period, and code-generation rules.") first so the voucher definition is available to link.
- Decide the win probability for each segment in advance.

1. Open your AI tool and describe the game you want to create. If possible, include the name, game type (Spin the Wheel or Scratchcard), validity period, and an overview of the reward segments.
    
    Example prompt: Set up a spin the wheel game called 'Summer Spin & Win', playable for 15 days once assigned. One segment gives the apparel voucher we just made, one gives 100 points, and one is 'Try Again' with no reward.
    
    Include the names and reward types for all segments in your first prompt if you have them. The agent asks for any missing details—such as win probability, maximum count, or the specific voucher to link—before creating any records.
2. When the agent reads back the complete game configuration—the game definition and all reward segments—review it carefully. If anything is wrong, correct it in chat.
    
    Example prompt: Change the validity window to 10 days, not 15
3. If the agent asks for the details of reward segment, provide the reward type, reward value, and win probability for each reward.
    
    The AI agent needs these details for each reward:
    
    - **Reward type:** Voucher, Points, Custom Reward, or No Reward
    - **Reward value:** The voucher definition name or the number of points to award
    - **Win probability:** The weighted win probability that determines the relative chance of winning a reward. For example, if two rewards have values of 10 and 30, their actual win odds are 25% and 75%.
    - **Maximum count (optional):** The maximum number of times the reward can be awarded across all members; leave blank for unlimited
4. When the configuration is correct, confirm that the agent should create and activate the records.
    
    Example prompt: Yes, create the game and make it active.
    
    The agent creates the GameDefinition and all GameReward records in one step and sets the game's status to Active.

To learn how to see the created game in your org, see [Offer Games to Members](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_games.htm&release=264.0.0&type=5 "Brands can keep its customers and loyalty program members engaged by offering them games as rewards. Use games to reward purchase-specific activities such as placing an order and non-purchase activities such as completing a survey.").