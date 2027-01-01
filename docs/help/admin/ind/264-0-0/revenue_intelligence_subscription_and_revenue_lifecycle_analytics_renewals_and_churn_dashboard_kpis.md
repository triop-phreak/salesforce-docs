---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b08c2e47f7d02c7153097f7edab3b02c49562067358a2b105bea2ddc13c73f90
title: Key Performance Indicators in Renewals and Churn Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_subscription_and_revenue_lifecycle_analytics_renewals_and_churn_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_subscription_and_revenue_lifecycle_analytics_renewals_and_churn_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc9a3a8a898ece4c6f38f0871e1152ad80345a5b4038f45f9aa156922ada689
description: Learn the definitions and calculations of key metrics in the Renewals and Churn dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Renewals and Churn Dashboard

Learn the definitions and calculations of key metrics in the Renewals and Churn dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| Metric | description | calculation |
| --- | --- | --- |
| Monthly Recurring Revenue (MRR) | Total recurring revenue generated monthly from active subscriptions. | Sum of AssetStatePeriod.MRR for active subscriptions where StartDate ≤ TODAY and (EndDate ≥ TODAY OR EndDate = NULL) |
| Active Subscriptions | Total number of active subscriptions currently generating revenue. | Count of unique AssetId from AssetStatePeriod where subscription is active and MRR > 0 |
| Booked Revenue | Total revenue booked during a given time period from subscriptions. | Aggregated from AssetStatePeriod based on revenue fields aligned with NGP logic |
| New Subscription Count | Number of new subscriptions initiated recently (e.g. last 90 days). | Count of records from AssetAction where CategoryEnum is Initial Sale or Upsells and MRRChange > 0 |
| Renewal Count | Total number of subscriptions renewed within the selected time window. | Count of records from AssetAction where CategoryEnum = 'Renewals' and MRRChange > 0 |
| Customer Renewal Rate | Percentage of customers who renewed their subscriptions within a defined period. | C / (C + D), where C = unique customer-renewed pairs, D = customer not renewed pairs (via order-subscription join logic) |
| Customer Churn Rate | Percentage of customers who did not renew subscriptions in a defined period. | 100% - Customer Renewal Rate |
| Subscription Churn Rate | Percentage of subscriptions that were not renewed or were cancelled in a period. | 1 - (A / (A + B)) where A = count of renewed subscriptions, B = not renewed subscriptions |
| MRR Churn | Portion of recurring revenue lost due to cancellations or downgrades. | Sum of MRR from AssetStatePeriod where AssetId matches AssetAction.CategoryEnum in ('Cancellations','Downsells') |
| Top Trending Products | Products with the highest positive or negative MRR change between two periods. | Compare MRR across two date ranges, calculate % change, rank top 5 by increase/decrease |
| Top Trending Accounts | Accounts with the highest subscription revenue changes between periods. | Compare MRR across two date ranges, calculate % change, rank top 5 by increase/decrease, grouped by Account.Name |
| Top Trending Account Owners | Sales reps showing the most significant change in MRR for accounts they manage. | Compare total MRR by account owner across timeframes, calculate delta and sort |
| Total Accounts | Total number of unique accounts with active or historical subscriptions. | Count of accounts from Order where related Asset has PricingTermUnit ≠ NULL |
| New Accounts | Accounts that subscribed for the first time within the selected period. | Count of accounts with initial subscriptions (AssetAction.CategoryEnum = 'Initial Sale') during selected date range |
| Churned Accounts | Accounts that had subscriptions expire or cancel during the selected period. | Count of accounts where AssetStatePeriod.EndDate falls in period and PricingTermUnit ≠ NULL |
| Upcoming Renewals | Number of subscriptions due to renew in the next 90 days. | Subscriptions where LifecycleEndDate ≤ NEXT\_90\_DAYS and CurrentMRR > 0, excluding those marked for cancellation |
| Sales Rep Leaderboard | Ranked list of top-performing sales reps based on active subscription MRR. | Aggregate MRR by sales rep using Account.Owner or Order.PrimaryContact as applicable |
| Total Products | Number of products with subscription-based selling models (term-defined or evergreen). | Count of unique products with associated assets and PricingTermUnit ≠ NULL |
| New Products | Products introduced in the selected period with at least one subscription. | Products from recent AssetAction entries with CategoryEnum = 'Initial Sale' and MRRChange > 0 |
| Renewed Products | Products that had active renewals during the selected period. | Products associated with AssetAction.CategoryEnum = 'Renewals' within the selected period |
| Churned Products | Products with subscriptions that were either inactive or cancelled by all customers during the selected period. | Products where AssetStatePeriod.EndDate falls in time window and PricingTermUnit ≠ NULL |