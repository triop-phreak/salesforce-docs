---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daf3d6bef55106d65e6654d1a9ac05aeb826c6d40a9978eb26e5f6733e8dbfcc
title: Account Health - Accounts in Focus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_account_health_accounts_in_focus_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_account_health_accounts_in_focus_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d8071c3ca790d79e4b8bf70cbe6246f2e4a5fc48e5e24309fcba4353e070ccd
description: Use the Account Health - Accounts in Focus dashboard to identify which accounts need follow-up for order inflow and to rank your best and worst performing accounts. This dashboard helps key account managers prioritize outreach toward the accounts with the most outstanding revenue and the widest actual-to-plan gaps.
products:
  - Manufacturing
release: "264"
---
# Account Health - Accounts in Focus

Use the Account Health - Accounts in Focus dashboard to identify which accounts need follow-up for order inflow and to rank your best and worst performing accounts. This dashboard helps key account managers prioritize outreach toward the accounts with the most outstanding revenue and the widest actual-to-plan gaps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with Manufacturing and Data 360 enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Filter by account owner, account type, account, parent account, industry, and account country to focus on a specific segment of your portfolio.

- The Which accounts do I need to follow up with for order inflow? section is based on currently active agreement schedules expiring this month, quarter, or year, and surfaces Outstanding Revenue, Planned Revenue, and Actual Revenue so you can see where committed volume has not yet converted to orders.
- The Which are my best and worst performing accounts? section ranks accounts by their Actual vs. Planned Difference, shown as a percentage or dollar value, with a toggle between active agreements and all agreements. Red bars flag accounts trailing plan; green flags those meeting or beating it.
- The Details Table lists agreement-level detail per account (sales agreement, state, schedule start and end dates, schedule status, actual revenue, planned revenue, and actual vs. planned revenue) for the selected time frame.

Next Best Actions: Set the expiry window to the current quarter and work the accounts with the highest Outstanding Revenue first. These have committed volume at risk of not converting before the schedule ends. Use the best/worst ranking in dollar view to size the impact of each underperforming account before you build your outreach list.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Filtering to schedules expiring this year, Rayler Parts' KAM sees $11.9M in Outstanding Revenue against $31.3M planned and $19.4M actual. The worst-performing ranking (in dollar view) shows one account at −$143.5M against plan. The KAM prioritizes outreach to the two accounts contributing the largest outstanding balances before their schedules lapse.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Outstanding Revenue | Committed revenue on active, expiring schedules not yet converted to orders. | $Planned Revenue - Actual Revenue$ |
| Planned Revenue | Total committed revenue for the accounts in the selected window. | Sum of planned revenue for active agreement schedules. |
| Actual Revenue | Total realized revenue for the accounts in the selected window. | Sum of actual revenue for active agreement schedules. |
| Actual vs. Planned Difference | Dollar or percentage gap ranking best- and worst-performing accounts. | $Actual Revenue - Planned Revenue$ (toggle to % of Planned) |