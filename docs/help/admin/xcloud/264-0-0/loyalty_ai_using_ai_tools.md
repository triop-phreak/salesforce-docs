---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 640005d81b4a722f66844f0e3d7b167f0426bde4f94d059fa6de6be91b170559
title: Using AI Tools for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_ai_using_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_using_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68439aa994c097c5bc20a7c808ad3a8e65d0e7d73e5dc5ab803e9b7994ff2f18
description: Manage loyalty programs by describing what you want to an AI tool, such as Claude Code or Agentforce Vibes. With headless setup, the AI tool asks you business questions and then creates and activates the Loyalty Management records in the correct order. You don't have to learn the setup sequence or create each record on a setup page.
products:
  - Loyalty Management
release: "264"
---
# Using AI Tools for Loyalty Management

Manage loyalty programs by describing what you want to an AI tool, such as Claude Code or Agentforce Vibes. With headless setup, the AI tool asks you business questions and then creates and activates the Loyalty Management records in the correct order. You don't have to learn the setup sequence or create each record on a setup page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion. For more information, see [Headless 360 MCP Server (beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).

In a headless setup, your AI tool connects to your Salesforce org through the Salesforce CLI and the Headless 360 MCP Server (beta). You describe your business rules in plain language. The AI tool checks your access, asks questions, and shows the configuration summary before it creates any records. You keep the business decisions, and the AI tool handles the record setup.

Loyalty Management supports these AI-driven workflows. The table lists each business goal, workflow, and headless capability.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56476e57">Business Goal</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56476e60">Workflow Summary</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Business Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d56476e57 ">
            <p style="margin-bottom:0;">Launch a loyalty program.</p>
          </td>

          <td data-label="Workflow Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d56476e60 ">A loyalty program manager or Salesforce admin describes the program to an AI tool
            and answers its business questions. The AI tool creates and activates the program,
            tier group and tiers, qualifying and redeemable currencies, earn and spend activities,
            and tier benefits in the required order.</td>

        </tr>
        <tr class="">
          <td data-label="Business Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d56476e57 ">
            <p style="margin-bottom:0;">Keep members engaged with seasonal vouchers, games, and milestone badges.</p>
          </td>

          <td data-label="Workflow Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d56476e60 ">A loyalty program manager describes a voucher, a spin-the-wheel or scratchcard
            game, or a badge to an AI tool. The AI tool asks for details, reads back the
            configuration for approval, and then creates and activates the records in an existing
            loyalty program.</td>

        </tr>
      </tbody>
    </table>

- **[Set Up Loyalty Programs with AI Tools (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_set_up_programs_ai_tools_solution_kit.htm&release=264.0.0&type=5)**  
    Describe your loyalty program in plain language to an AI agent, and headless setup creates and activates a brand-new program in Loyalty Management. Loyalty program managers and marketing managers answer business questions instead of creating records one setup page at a time. The AI tool creates your loyalty program, a tier model and its qualifying-point currency, tier assessment rules, redeemable currencies, accrual and redemption activities, and tier benefits.
- **[Manage Loyalty Vouchers, Games, and Badges with AI Tools (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_ai_manage_experience_solution_kit.htm&release=264.0.0&type=5)**  
    Keep loyalty members engaged with vouchers, interactive games, and milestone badges. Describe what you want to an AI agent, and headless setup creates and activates the voucher definitions, games and game rewards, and badges in your loyalty program.