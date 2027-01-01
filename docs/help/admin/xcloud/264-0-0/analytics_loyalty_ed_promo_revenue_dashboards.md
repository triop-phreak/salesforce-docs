---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 405f2ae4323f7dfb27072e8fcf690d03347fa99881d304cdb4dcbffdf0943437
title: Predictions for Promotion Revenue (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_loyalty_ed_promo_revenue_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_loyalty_ed_promo_revenue_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcb1e1ff91f17e4c8e84b66c3e991de1e55adb8e027f2e7ed9cc12218a19130e
description: The Predictions for Promotion Revenue app gives predictions on revenue generated from promotions and lets you identify target segments that generate higher revenue, and devise strategies to improve promotion revenue.
products:
  - Loyalty Management
release: "264"
---
# Predictions for Promotion Revenue (Beta)

The Predictions for Promotion Revenue app gives predictions on revenue generated from promotions and lets you identify target segments that generate higher revenue, and devise strategies to improve promotion revenue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note This feature is a Beta Service. Customers can opt to try this Beta Service at their sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

The Predictions for Promotion Revenue (Beta) app includes two dashboards.

- Predicted Promotion Revenue (Beta)
- Predicted Revenue for Promotion Embedded (Beta)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The predictions you see in the app are only for Individual and Corporate member types.

## Predicted Promotion Revenue (Beta)

Use the Predicted Promotion Revenue (beta) dashboard to get insights into the predicted revenue generated from a promotion and identify target segments that generate higher revenue.

The dashboard charts answer these questions:

- What’s predicted revenue for each market segment?
- What’s the predicted revenue by states, loyalty tiers, and member interests?
- What are the factors affecting the promotion’s predicted revenue?

## Predicted Revenue for Promotion Embedded (Beta)

Embed this dashboard on a promotion page to view the predictions for targeted segments and identify factors that affect the predicted revenue.

The dashboard charts answer these questions:

- What’s the predicted revenue for the promotion’s target segments?
- Which market segments can generate high revenue?

## Feature Variables

The generated dataset includes the following data.

  
| Variable Name | Data Type | Description |
| --- | --- | --- |
| Revenue from Promotion | Numeric | Total revenue generated from the promotion. |
| Promotion Start Period | Numeric | Start time of the promotion. |
| Promotion End Period | Numeric | End time of the promotion. |
| Promotion Start Day | Numeric | Day when the promotion started. |
| Promotion Duration | Numeric | Total duration of the promotion. |
| Promotion Type | Text | Type of promotion. |
| Promotion Currency | Text | Currency associated with the promotion. |
| Promotion Reward Points | Numeric | Total reward points from the promotion. |
| Promotion Enrollment Required | Boolean | Indicates if enrollment is required for the promotion. |
| Promotion Enrollment Duration | Numeric | Time taken to enroll in the promotion. |
| Maximum Promotion Reward | Numeric | Highest reward earned from the promotion. |
| Promotion Partners | Numeric | Total number of promotion partners. |
| Member Preference for Promotion Partners | Numeric | Promotion partners preferred by the member. |
| Promotion Products | Numeric | Total number of promotion products. |
| Member Preference for Promotion Product | Numeric | Promotion products preferred by the member. |
| Membership Duration (Days) | Numeric | Total membership duration in days. |
| Member Enrollment Channel | Text | Channel through which the member has enrolled for the program. |
| Member Age | Numeric | Age of the loyalty program member. |
| Member State/Province & City | Text | Member's billing state and city. |
| Member Tier | Text | Name of the member’s current program tier. |
| Member Current Tier Duration (Months) | Numeric | Number of months the member has been in the tier. |
| Member Interest | Text | Activities that the member is interested in. |
| Member Segment 1 | Text | Member’s market segment. |
| Member Segment 2 | Text | Member’s market segment. |
| Transaction Amount | Numeric | Total transaction amount. |
| NQP Accrued | Numeric | Total non-qualifying points accrued. |
| Accruals | Numeric | Total number of accrual transactions. |
| Expired Points | Numeric | Total expired points. |
| Average Time Between Accrual Transactions | Numeric | Average duration between accrual transactions. |
| Days Since Last Accrual | Numeric | Number of days since the last accrual transaction. |
| Lifetime Transactions | Numeric | Total number of transactions during the members lifetime. |
| Lifetime Transaction Amount | Numeric | Total transaction amount during the members lifetime. |
| Average NQP Accrued per Transaction | Numeric | Average number of non-qualifying points accrued per transaction. |
| Average Transaction Amount | Numeric | Average of all the transaction amounts. |
| Sum of Average Transaction Amounts for Promotion Products | Numeric | Sum of average transaction amounts of a product across all promotion products. |
| Total Average Transaction Amount for Promotion Partners | Numeric | Sum of average transaction amounts of a partner across all promotion partners. |