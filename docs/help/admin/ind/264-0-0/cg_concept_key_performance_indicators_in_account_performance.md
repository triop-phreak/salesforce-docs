---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb829f13e2a2ba5c17bb07cbcbc246a338e2f5c914cd11d98e294e08810f71b
title: Key Performance Indicators in Account Performance Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_key_performance_indicators_in_account_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_key_performance_indicators_in_account_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ad19518e777a119282f120d232f5d7bbc65ccc7ba7cbe5af3c773951988f7aa
description: Learn more about the key metrics shown in the Account Performance dashboard.
products:
  - Consumer Goods
release: "264"
---
# Key Performance Indicators in Account Performance Dashboard

Learn more about the key metrics shown in the Account Performance dashboard.

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Revenue | Total revenue from sales orders, serving as the primary cumulative revenue metric. | SUM(SalesOrderProduct. TotalLineAmount) |
| Average Weekly Revenue | Average weekly Revenue. Primary Metric for revenue trending. | SUM(SalesOrderProduct. TotalLineAmount) / MAX(1, COUNTD(SalesOrder.YearWeek)) |
| Quantity | The allocated cumulative volume from sales orders, which serves as the primary metric for Last Account Visit analysis. | SUM(SalesOrderProduct. AllocatedQuantity) |
| Average Weekly Quantity | Average number of visits per week. Used for monitoring visit frequency and field coverage efficiency. | SUM(SalesOrderProduct. AllocatedQuantity) / MAX(1, COUNTD(SalesOrder.YearWeek)) |
| Visits | Total visit count, serving as a primary cumulative metric for visit volume. | COUNT(Visit.Id) WHERE Visit.Status IN ('Completed', 'Abandoned') |
| Average Weekly Visits | Average number of visits per week. Used for monitoring visit frequency and field coverage efficiency. | Visits / MAX(1, COUNTD(Visit.YearWeek)) |
| High Priority Visits Not Completed | Overdue High Priority Visits, serving as a critical metric for visit execution performance. | COUNTD(Visit.Id) WHERE Visit.Priority = 'High' AND Visit.Status IN ('Abandoned', 'Planned') AND Visit.PlannedVisitStartTime ≤ DATEADD('day', -1, TODAY()) |
| Average Weekly High Priority Visits Not Completed | Average number of overdue high-priority visits per week. Used for visit performance trending. | High Priority Visits Not Completed / MAX(1, Count of distinct Visit.YearWeek) |
| Open Customer Tasks | Total number of open customer tasks. Used for monitoring task completion and workload.. | COUNTD(AccountTask.Id) WHERE AccountTask.TaskStatus ≠ 'Closed' |
| Average Weekly Open Customer Tasks | Average number of open tasks per week. Used for monitoring task workload and backlog trends. | Open Customer Tasks / MAX(1, Count of distinct AccountTask.YearWeek) |
| Out-of-Stock Occurrences | The number of out-of-stock product occurrences. Essential for supply chain and inventory management. | COUNTD(RetailVisitKPI.Product) WHERE SurveyCategory = 'Distribution' AND IndicatorDataTypeName = 'Toggle' AND ActualValue = 'OutOfStock' |
| Average Weekly Out-of-Stock Occurrences | Average number of out-of-stock occurrences per week. Used for inventory availability trending. | Out-of-Stock Occurrences / MAX(1, Count of distinct Visit.YearWeek) |
| Facing Non-Compliant Product | Products with shelf facing non-compliance. Measures planogram execution at retail. | COUNTD(RetailVisitKPI.Product) WHERE SurveyCategory = 'Facing' AND IndicatorDataTypeName = 'Decimal' AND ActualValue ≠ TargetValue |
| Average Weekly Facing Non-Compliant Product | Average number of facing compliance issues per week. Used for shelf compliance trending. | Facing Non-Compliant Product / MAX(1, Count of distinct Visit.YearWeek) |
| Non-Distributed Product | Products not distributed to locations. Measures distribution coverage and identifies gaps. | COUNTD(RetailVisitKPI.Product) WHERE SurveyCategory = 'Distribution' AND IndicatorDataTypeName = 'Toggle' AND ActualValue = 'NotDistributed' |
| Average Weekly Non-Distributed Product | Average number of non-distributed products per week. Used for distribution coverage trending. | Non-Distributed Product / MAX(1, Count of distinct Visit.YearWeek) |
| Price Non-Compliant Product | Number of products with price compliance issues. Used for monitoring retail pricing execution across accounts, products, and locations. | COUNTD(RetailVisitKPI.Product) WHERE SurveyCategory = 'Price' AND IndicatorDataTypeName = 'Decimal' AND ActualValue ≠ TargetValue |
| Average Weekly Price Non-Compliant Product | Average number of price compliance issues per week. Used for pricing compliance trending. | Price Non-Compliant Product / MAX(1, Count of distinct Visit.YearWeek) |