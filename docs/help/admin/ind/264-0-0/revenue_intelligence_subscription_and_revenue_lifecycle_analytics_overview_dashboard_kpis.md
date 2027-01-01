---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a62d07580fc65a98a9b3a86b52a63f658dd95169f4e8ba6606e06c7c24cafc9
title: Key Performance Indicators in Overview Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_subscription_and_revenue_lifecycle_analytics_overview_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_subscription_and_revenue_lifecycle_analytics_overview_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d404f1ebfb2697eba434b76cd33b5281241401db0f307e5255c2e04768d9d6d8
description: Learn the definitions and calculations of key metrics in the Overview dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Overview Dashboard

Learn the definitions and calculations of key metrics in the Overview dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| metric | description | calculation |
| --- | --- | --- |
| Monthly Recurring Revenue (MRR) | Total recurring revenue generated monthly from active subscriptions. | Sum of AssetStatePeriod.MRR for active subscriptions where StartDate ≤ TODAY and (EndDate ≥ TODAY OR EndDate = NULL) |
| Active Subscriptions | Total number of active subscriptions currently generating revenue. | Count of unique AssetId from AssetStatePeriod where subscription is active and MRR > 0 |
| Booked Revenue | Total revenue booked during a given time period from subscriptions. | Aggregated from AssetStatePeriod based on revenue fields aligned with NGP logic |
| New Subscription Count | Number of new subscriptions initiated recently (e.g. last 90 days). | Count of records from AssetAction where CategoryEnum is Initial Sale or Upsells and MRRChange > 0 |
| Renewal Count | Total number of subscriptions renewed within the selected time window. | Count of records from AssetAction where CategoryEnum = 'Renewals' and MRRChange > 0 |
| Sales Rep Leaderboard | Ranked list of top-performing sales reps based on active subscription MRR. | Aggregate MRR by sales rep using Account.Owner or Order.PrimaryContact as applicable |
| Subscription Growth Trend | Trend showing monthly growth in subscription revenue over time. | Time-series chart plotting Subscription Revenue over Duration in Months from AssetStatePeriod |
| Subscription Details Table | Detailed list of active subscriptions with account, owner, product, and renewal information. | Data table displaying fields: Subscription ID, Account ID, Owner, Product Name, Status, Priority, Renewal Due In, Created On |