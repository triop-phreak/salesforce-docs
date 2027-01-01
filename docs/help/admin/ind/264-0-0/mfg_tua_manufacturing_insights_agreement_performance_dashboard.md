---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9e0c913b48cdc71cdef800529a180927850359e4dca6ff5dd8c0f9fd0f0eee0
title: Account Insights - Agreement Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_agreement_performance_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_agreement_performance_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16b8794383467712c36ef6a7ad4220e3c1158c32f214ec9fec341eb8a6195c65
description: Use the Account Insights - Agreement Performance dashboard to evaluate how an account is performing against its revenue commitments over time, compare current prorated revenue against the same period from the previous year, and project whether the account is on track to meet its full-year targets. This dashboard helps key account managers move beyond point-in-time snapshots to understand performance trends and anticipate shortfalls before they become material.
products:
  - Manufacturing
release: "264"
---
# Account Insights - Agreement Performance

Use the Account Insights - Agreement Performance dashboard to evaluate how an account is performing against its revenue commitments over time, compare current prorated revenue against the same period from the previous year, and project whether the account is on track to meet its full-year targets. This dashboard helps key account managers move beyond point-in-time snapshots to understand performance trends and anticipate shortfalls before they become material.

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

Filter by time period and agreement to focus on specific performance windows or individual contracts within the account.

- The Prorated Actual Amount section calculates revenue earned based on actual daily amounts multiplied by active schedule days up to the selected date, enabling fair like-for-like comparisons across periods of different lengths.
- The Previous Year Revenue Variance section compares the current prorated actual revenue against the exact same prorated period from the prior year, helping key account managers distinguish genuine performance decline from seasonal variation.
- The Revenue Projection section combines prorated actuals with planned amounts for remaining valid schedules to project the expected full-year revenue, giving key account managers an early warning of potential shortfalls.
- The Revenue Realization Rate section shows the efficiency of actual revenue generated versus planned revenue allocations, expressed as a percentage, providing a consistent benchmark for account health.
- The Actual vs. Planned Variance section shows the net dollar discrepancy between prorated actual and planned amounts, making it clear whether an account is overperforming or underperforming against its schedule at any point in the year.

Next Best Actions: Monitor Previous Year Revenue Variance monthly to detect whether account performance is trending up or down relative to the prior year. Use Revenue Projection at the start of each quarter to identify accounts at risk of missing full-year targets and initiate recovery conversations before the shortfall becomes material.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example For Rayler Parts, the dashboard shows a Prorated Actual Amount of $1.82M against a Prorated Planned Amount of $2.0M — a Revenue Realization Rate of 91%. Previous Year Revenue Variance shows -8% compared to the same period last year, indicating the account is not just underperforming against plan but also declining year-over-year. Revenue Projection for the full year is $2.1M against $2.4M planned, flagging an expected $300K shortfall. The key account manager uses this data to prepare a mid-year recovery discussion with the account focused on closing the gap in the second half.

## Key Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21979e117">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21979e120">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21979e123">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e117 ">Prorated Actual Amount</td>

            <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e120 ">Calculates the revenue earned based on daily actual amounts
              multiplied by active schedule days up to today or the selection date.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e123 ">
              <p dir="ltr">[Actual Daily Amount] * [Actual Prorated Days]</p>
              <p style="margin-bottom:0;" dir="ltr">Where Actual Daily Amount = [Derived Actual Amount] / [Total Schedule
                Days]</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e117 ">Previous Year Revenue Variance (%)</td>

            <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e120 ">Compares the current prorated actual revenue against the exact same
              prorated period from the previous year.</td>

            <td data-label="Calculation" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e123 ">IF [Prorated Actual Amount] &gt; 0 THEN (([Previous Year Actual Amount]
              - [Prorated Actual Amount]) / [Prorated Actual Amount]) ELSE 0 END</td>

          </tr>
          <tr class="">
            <td data-label="Metric" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e117 ">Revenue Projection</td>

            <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e120 ">Projects the expected total revenue by combining the prorated actual
              amount with planned amounts for valid schedules.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e123 ">
              <p dir="ltr">[Prorated Actual Amount] + [Planned Amount]</p>
              <p style="margin-bottom:0;" dir="ltr"><em>Where Planned Amount = [Planned Daily Amount] * [Planned Prorated
                  Days]</em></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e117 ">Revenue Realization Rate</td>

            <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e120 ">The percentage efficiency of actual revenue generated versus planned
              revenue allocations.</td>

            <td data-label="Calculation" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e123 ">SUM([Prorated Actual Amount]) / SUM([Prorated Planned
              Amount])</td>

          </tr>
          <tr class="">
            <td data-label="Metric" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e117 ">Actual vs Planned Variance</td>

            <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e120 ">The net dollar discrepancy showing whether an account is
              overperforming or underperforming against its schedule.</td>

            <td data-label="Calculation" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d21979e123 ">[Prorated Actual Amount] - [Prorated Planned Amount]</td>

          </tr>
        </tbody>
      </table>