---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32fa12cb0728dcf1e1cedb915b5f8875f1d0cbd42660090be09951b5ef6aca42
title: AI Wealth Client Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_generate_ai_wealth.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_generate_ai_wealth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a39b28c759a57e5cb88f4895104f6a6991e21f121048bad7b672d47159b2f59
description: Generate client summaries that include key financial information for your client, including financial plans, goals, accounts, holdings, and open cases. The summary derives the information from the financial accounts, financial plans, financial goals, financial holdings, and case records. To view the summary, drag the Einstein Summary component to the page and configure the attributes.
products:
  - Financial Services
release: "264"
---
# AI Wealth Client Summaries

Generate client summaries that include key financial information for your client, including financial plans, goals, accounts, holdings, and open cases. The summary derives the information from the financial accounts, financial plans, financial goals, financial holdings, and case records. To view the summary, drag the Einstein Summary component to the page and configure the attributes. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Starter</strong>,
              <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To use this feature, you must install the Financial Services Cloud package for your org.

To help financial advisors to grow their business and provide a client financial summary, use the Artificial Intelligence (AI) wealth summary flows. On a client's account record page, an advisor can view their client's portfolio performance, financial plans and goals progress, financial holdings, financial accounts, and open cases.

The AI wealth client summary process contains these flows:

- Get Financial Plans—Gets financial plans for the prompt template that triggered the flow and adds details of the financial plans to the prompt instructions.
- Get Financial Goals—Gets financial goals for the prompt template that triggered the flow and adds details of the financial goals to the prompt instructions.
- Get Financial Accounts—Gets financial accounts for the prompt template that triggered the flow and adds details of the financial accounts to the prompt instructions.
- Get Financial Holdings—Gets financial plan holdings for the prompt template that triggered the flow and adds details of the financial plan holdings to the prompt instructions.
- Get Open Cases - Get open cases for the prompt template that triggered the flow and adds details of the open cases to the prompt instructions.

## Explore and Learn

Watch this video to understand how you can use AI Wealth Client Summaries.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png)AI-Powered Wealth Client Summaries](https://salesforce.vidyard.com/watch/uG3kNHjBc2Yt66bWxJuwrD).

- **[Enable Einstein for Wealth Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_generate_ai_wealth_enable_einstein_wealth_management.htm&release=264.0.0&type=5)**  
    To use the Einstein generative Artificial Intelligence (AI) features to generate a summary from records, turn on Einstein for Wealth Management in Setup.

#### See Also

- [Einstein Summary](https://help.salesforce.com/s/articleView?id=ind.einstein_summary.htm&type=5&language=en_US)
- [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Financial Plans and Goals](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_overview.htm&type=5&language=en_US)