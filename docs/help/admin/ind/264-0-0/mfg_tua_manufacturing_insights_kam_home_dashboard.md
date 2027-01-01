---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ee889ddaea68ad6c8adb6e5c4815b01f5de1e2c8e966c43376815fe775679a1
title: Key Account Manager Home
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_kam_home_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_kam_home_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 599664f13824fdc1850ca3c9f8d7a0219098dace3c0b3944260c6f9db2ca1155
description: Use the Key Account Manager (KAM) Home dashboard to monitor the overall health of your book of business and identify where revenue is at risk across all active sales agreements. This dashboard provides the account managers with a centralized view of agreement compliance, revenue leaks, and renewal priorities, enabling them to take proactive action before underperformance impacts financial targets.
products:
  - Manufacturing
release: "264"
---
# Key Account Manager Home

Use the Key Account Manager (KAM) Home dashboard to monitor the overall health of your book of business and identify where revenue is at risk across all active sales agreements. This dashboard provides the account managers with a centralized view of agreement compliance, revenue leaks, and renewal priorities, enabling them to take proactive action before underperformance impacts financial targets.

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

Filter the dashboard data based on account, agreement status, product category, and time period to focus analysis on specific agreements or segments of your portfolio.

- The Agreement Compliance section displays the Agreement Compliance Rate and Planned vs. Actual Revenue, giving KAMs an immediate view of how closely partner purchase volumes are tracking against committed targets across the entire book of business.
- The Revenue Leak section shows the Total Revenue Leak metric, calculated as the gap between planned and actual amounts for underperforming agreements. Use this section to prioritize outreach to accounts contributing the most to revenue shortfall.
- The Renewal Health section highlights agreements approaching their end date within 90 days, showing the total value at stake. This helps KAMs proactively engage accounts before agreements lapse without renewal.
- The Cancellation Revenue Loss section tracks the total planned value of agreements that were cancelled before their end date, helping teams understand the financial impact of early terminations and identify patterns that may indicate systemic issues.

Next Best Actions: Review Total Revenue Leak weekly to identify which agreements are falling behind and schedule account reviews before the gap widens. Use Renewal Health to build an outreach plan for accounts whose agreements are approaching expiration. Monitor Cancellation Revenue Loss over time to identify whether cancellations are concentrated in specific product lines, regions, or account segments.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Rayler Parts has 47 active sales agreements totaling $12.8M in planned revenue. The KAM Home dashboard shows an Agreement Compliance Rate of 87%, with $1.2M flagged as Total Revenue Leak across the 5 lowest-performing agreements. Three agreements are expiring within 90 days, representing $680K in renewal value. The KAM prioritizes outreach to the two accounts contributing $820K of the revenue leak and schedules renewal conversations for the expiring agreements.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Agreement Compliance Rate | Measures how closely actual purchase volumes match committed volumes. | (Actual Quantity / Planned Quantity) \* 100 |
| Total Revenue Leak | Potential revenue lost due to underperforming agreements. | Sum of (Planned Amount - Actual Amount) for all agreements where Planned > Actual. |
| Planned vs. Actual Revenue | Comparison of total dollar value committed vs. realized. | Total Planned Amount vs. Total Actual Amount |
| Renewal Health | Value of agreements reaching end date within 90 days. | Sum(Amount) of agreements where End Date <= TODAY + 90. |
| Cancellation Revenue Loss | The total value of revenue lost from agreements that were cancelled before their end date. | Sum(Planned Amount) for all agreements with status set to 'Cancelled'. |