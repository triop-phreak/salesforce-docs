---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf438a7a30ddb430105a1922d68ac73b3b274193003b0845b9696793bad28e76
title: Account Performance (Embedded)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_account_performance_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_account_performance_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db6e37f51173f46df3063308aa15b2b28ccfe5eb3a3a01cc75722b1bd6304fe6
description: Use the Account Performance dashboard, embedded on the Account record, to evaluate how a specific account is tracking against its revenue commitments before customer meetings or business reviews. This dashboard gives the key account managers immediate, in-context visibility into account-level realization and agreement performance without leaving the account record.
products:
  - Manufacturing
release: "264"
---
# Account Performance (Embedded)

Use the Account Performance dashboard, embedded on the Account record, to evaluate how a specific account is tracking against its revenue commitments before customer meetings or business reviews. This dashboard gives the key account managers immediate, in-context visibility into account-level realization and agreement performance without leaving the account record.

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

Filter by time period and agreement status to focus on active commitments or analyze historical performance trends for the account.

- The Account Realization section shows the percentage of planned revenue that has been converted to actual revenue, giving key account managers a single number that reflects the overall health of the account relationship.
- The Agreement Attainment section breaks down performance by individual agreement, showing which specific contracts are meeting targets and which are underperforming, enabling focused conversations with the account.
- The Revenue Variance section quantifies the dollar gap between planned and actual revenue, helping key account managers understand the financial magnitude of underperformance and prepare recovery plans.

Next Best Actions: Check Account Realization before every customer meeting to understand where the account stands against its commitments. Use Agreement Attainment to identify which specific agreements need recovery plans and focus the conversation on those line items during business reviews.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example On Rayler Parts' account record, the dashboard shows an Account Realization of 91% against $2.4M in planned revenue, with a Revenue Variance of -$220K. Agreement Attainment shows two agreements underperforming — "Premium Components 2026" at 78% and "Industrial Fasteners 2026" at 82%. The KAM uses this data to prepare a targeted business review focused on recovering performance in those two agreements.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Account Realization % | Percentage of account plan converted to actual revenue. | $(Total Actual Revenue / Total Planned Revenue) \\times 100$ |
| Agreement Attainment | Tracks which specific agreements are meeting targets. | $(Actual Value / Planned Value)$ per Agreement ID |
| Revenue Variance | Dollar difference between expected and actual revenue. | $Total Actual Amount - Total Planned Amount$ |