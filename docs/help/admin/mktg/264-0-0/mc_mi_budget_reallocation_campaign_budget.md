---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10966d9abb14b4f77d1139dc28f400c94ebc479eb79338d7a28c03ea2b11a174
title: Reallocate Daily Campaign Budgets (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_budget_reallocation_campaign_budget.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_budget_reallocation_campaign_budget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ebfdd3ed76313eeac098c1cd85873365e396b2870dfa98d5bac02aa5821f544
description: Use Budget Reallocation to shift daily budgets among campaigns within Google Ads or Meta Ads, or across both channels, based on a metric you select.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Reallocate Daily Campaign Budgets (Beta)

Use Budget Reallocation to shift daily budgets among campaigns within Google Ads or Meta Ads, or across both channels, based on a metric you select.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note Budget Reallocation is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons, and in <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12681e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12681e84 ">To use Budget Reallocation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12681e84 ">Marketing Intelligence User</td>

          </tr>
        </tbody>
      </table>

**Before You Begin**

Ask your Salesforce admin to turn on **Budget Reallocation (Beta)** in the Feature Manager in Marketing Intelligence. Then make sure that:

- The data space uses the latest version of the Semantic Data Model. If Budget Reallocation isn't available, ask your Salesforce admin to upgrade the semantic model in Marketing Intelligence Setup.
- Each campaign is active for at least 7 days.
- The campaigns use the same currency.
- Wait at least 3 days before reallocating the same campaign.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note For best results, [pause low-performing ads](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pmo_pause_ads.htm&release=264.0.0&type=5 "Use the Paid Media Optimization Agent in Marketing Intelligence to review recommendations and pause selected ads on Google Ads, Meta Ads, and LinkedIn Ads.") before reallocating your budget.

**Reallocate the Budget**

1. In Marketing Intelligence, from the **Home** tab, select **Boost Performance**.
    
    The **Optimization Suggestions** panel opens on the right.
2. On the **Optimize Budget** card, select **View Details**.
    
    The **Optimize Budget** window opens.
3. In the left panel, select a metric and select the channels to include.
4. In **New Daily Budget**, enter the total daily budget to allocate across campaigns.
5. Expand **Optimization Guardrails**.
    
    Set **Daily Budget Range** to define the minimum and maximum daily budget for each campaign. Set **Maximum Daily Change Percentage** to limit how much a campaign’s daily budget can change in one day.
6. Select **Calculate**.
    
    Budget Reallocation shows a suggested budget for each campaign in the **Budget Allocation by Campaign** table.
7. Review the suggested budgets.
8. Select **Reallocate Budget**.
9. In the confirmation dialog, review the current and new daily budget totals, then select **Reallocate**.

Budget Reallocation applies the approved budget changes. Larger changes can take longer to apply in ad channels. You can view the results in the Activity Log on the **Planning Center** tab.

#### See Also

- [Pause Low-Performing Ads with Paid Media Optimization Agent (Beta)](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pmo_pause_ads.htm&release=264.0.0&type=5 "Use the Paid Media Optimization Agent in Marketing Intelligence to review recommendations and pause selected ads on Google Ads, Meta Ads, and LinkedIn Ads.")