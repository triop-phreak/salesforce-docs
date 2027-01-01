---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9372003656e789d9ae05e6478928f4c5a893f6103bcb8ef407aa952bb5aa512d
title: Account Health - Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_account_health_overview_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_account_health_overview_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b796f57c8b573557c36274278f52e8237be361423a2f64e9a4b975d0274e2e9c
description: Use the Account Health - Overview dashboard to get a single, top-of-funnel view of your planned book of business and how your accounts are tracking against their sales forecast. This dashboard gives key account managers and territory managers an immediate read on overall business health before drilling into individual accounts.
products:
  - Manufacturing
release: "264"
---
# Account Health - Overview

Use the Account Health - Overview dashboard to get a single, top-of-funnel view of your planned book of business and how your accounts are tracking against their sales forecast. This dashboard gives key account managers and territory managers an immediate read on overall business health before drilling into individual accounts.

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

Filter by account owner, account, account type, parent account, industry, account country, and start date to focus the view on a specific segment of your portfolio.

- Get a quick view of key metrics such as planned revenue, actual revenue, and the percentage of business generated from sales agreements, helping you understand how much of your planned book is backed by active agreements.
- Easily compare forecast revenue against actual revenue realization (orders) and surface the Actual vs. Forecast Difference, so you can see at a glance whether your accounts are collectively beating or trailing forecast — with a cumulative or month-over-month (MoM) view and a selectable date range.
- The Details Table lists per-account performance (account name, account owner, status, active days, actual revenue, forecast revenue, and attainment) for the selected time frame.

Next Best Actions: Check the Sales Forecast summary at the start of each period to confirm whether your accounts are collectively on track. Use the attainment ranking to spot which accounts are dragging the overall number down, then switch to MoM view to see whether a shortfall is a one-off or a sustained trend before scheduling account reviews.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Rayler Parts' KAM opens Account Health - Overview and sees Planned Business at 97.8%, with Sales Forecast showing $756.2M forecast revenue against $871.3M actual revenue (orders), a +$115.1M difference, or 115.21% attainment. The attainment ranking shows two accounts trailing below 80%. The KAM switches to the MoM view, confirms the shortfall started three months ago, and schedules reviews for the two underperforming accounts.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Planned Revenue | Total forecasted revenue across the selected accounts. | Sum of forecasted revenue for the selected period. |
| Actual Revenue (Orders) | Total realized revenue from orders across the selected accounts. | Sum of actual order revenue for the selected period. |
| Actual (Orders) vs. Planned | Difference between realized order revenue and forecasted revenue, measured in amount. | $Actual Revenue (Orders) - Forecast Revenue$ |
| Realization | How closely actual order revenue tracks the forecast. | $(Actual Revenue (Orders) / Forecast Revenue) \\times 100$ |