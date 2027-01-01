---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c47c49a0df31beae56073834aa687b710d6462c422f6d508faefd6cd80d8891
title: Account Health - My Account Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_account_health_my_account_relationships_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_account_health_my_account_relationships_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a55fc4885c6499389d89b41629c825ea1866e6f52b09e3cb2cdb5ad3ea36fa2c
description: Use the Account Health - My Account Relationships dashboard to understand the length and value of your account relationships, including how long each account has been (and will remain) under agreement and its Customer Lifetime Value (CLV). This dashboard helps key account managers identify their most valuable long-term relationships and spot accounts whose value or tenure is at risk.
products:
  - Manufacturing
release: "264"
---
# Account Health - My Account Relationships

Use the Account Health - My Account Relationships dashboard to understand the length and value of your account relationships, including how long each account has been (and will remain) under agreement and its Customer Lifetime Value (CLV). This dashboard helps key account managers identify their most valuable long-term relationships and spot accounts whose value or tenure is at risk.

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

Filter by account owner, account type, account, parent account, industry, and account country, and toggle between active accounts and all accounts.

- The summary row shows the number of accounts, Actual Revenue (to date), Planned Revenue (starting tomorrow), and Average Customer Lifetime Value, giving a portfolio-level read on relationship value.
- The How long are my accounts' relationships? section shows, per account, the length of relationship to date alongside the future (agreed-upon) length of relationship, so you can see which relationships are maturing and which are approaching their contracted end.
- The Which are my most and least valuable accounts? section plots Revenue Realization (to date) against total length of relationship, with bubble size representing Customer Lifetime Value or Revenue, and an Average Realization reference line to separate over- and under-realizing accounts.
- The Details Table lists relationship details per account (actual revenue, revenue realization, length of relationship to date, future length of relationship, planned revenue, customer lifetime value, and agreement dates).

Next Best Actions: Use the value-vs-tenure plot to find accounts that are large by CLV but sit below the Average Realization line — these are your highest-value relationships that are currently underperforming and warrant a retention plan. Cross-check the relationship-length bars to see which high-value accounts are nearing their agreed-upon end date and prioritize renewal conversations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Across five active accounts, Rayler Parts' KAM sees $347.6M actual revenue to date, $328.4M planned revenue starting tomorrow, and an average CLV of $122.3M. The value plot shows one high-CLV account sitting below the Average Realization line with a relationship length of 1.5 years and a future length of only 0.3 years — a large, underperforming relationship close to expiry. The KAM builds a targeted renewal and recovery plan for that account.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Actual Revenue (to date) | Total realized revenue across accounts up to today. | Sum of actual revenue to date. |
| Planned Revenue (starting tomorrow) | Total committed revenue on schedules beginning after today. | Sum of planned revenue for future schedules. |
| Length of Relationship (to date) | Years the account has been under agreement so far. | Elapsed agreement duration in years. |
| Future Length of Relationship (agreed upon) | Remaining contracted years on active agreements. | Remaining agreement duration in years. |
| Customer Lifetime Value (CLV) | Total expected value of the account relationship. | $Actual Revenue + (Planned Revenue \\times Revenue Realization)$ |