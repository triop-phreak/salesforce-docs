---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25e62326aadf18e55fea1555b4d53cebcdc2bf7934ebc057b05e48594dd96bcb
title: Ask a Commission Question
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_ask_comp_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_ask_comp_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ea2d8a939a5f6b1f78465683e62974ddd0d4aed59b7a683b4ad53064f85b061
description: Reps ask the Spiff Compensation Agent about an amount, a deal, a payout rule, or the statement status. Compare the answer with the linked statement before you treat the amount as your payout. Spiff Compensation agent will be available in January 2027.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Ask a Commission Question

Reps ask the Spiff Compensation Agent about an amount, a deal, a payout rule, or the statement status. Compare the answer with the linked statement before you treat the amount as your payout. Spiff Compensation agent will be available in January 2027.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d55010e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55010e76 ">To ask about your statements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55010e76 ">Oauth:manage (my own)</td>

          </tr>
        </tbody>
      </table>

1. Open the Compensation Agent in Salesforce Lightning or on the statement.
2. Type your question.
    
    For example, ask "What is my commission for the current period?" or "How much did I make on the Northstar expansion?" Include the plan name or statement period when you have more than one plan.
3. If the agent lists more than one matching deal, select the deal, and then ask for the commission on that deal.
4. Open the statement link in the answer.
    
    For a rule explanation, open the linked compensation line item. Compare the amount, the period, the rule, and the freeze or approval status with the answer.
5. When you still need an admin, open a ticket from the chat.
    
    The ticket goes to the tickets queue in Salesforce Spiff.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_example.png)

Example

Priya asks, "How much did I make on the Northstar expansion?" The answer lists the sample dates, amount, payout, and rule from the obligations on her Cloud Kicks statement, and links that statement. Priya opens the statement and checks the same amount before she treats it as her payout.