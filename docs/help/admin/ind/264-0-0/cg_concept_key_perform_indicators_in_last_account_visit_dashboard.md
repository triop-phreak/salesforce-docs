---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccfde0d2c40da0672cd1ba3cbd65578c7b3b284e03770f3922cf6b3db440c4b2
title: Key Performance Indicators in Last Account Visit Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_key_perform_indicators_in_last_account_visit_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_key_perform_indicators_in_last_account_visit_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efe1fe8a2f18cb3b73ce7cd5f2e61910396b349a45194ac118498d80f36db549
description: Learn more about the key metrics shown in the Last Account Visit dashboard.
products:
  - Consumer Goods
release: "264"
---
# Key Performance Indicators in Last Account Visit Dashboard

Learn more about the key metrics shown in the Last Account Visit dashboard.

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Revenue | The revenue from the last account visit. | SUM(SalesOrderProductVisit. TotalLineAmount) WHERE Visit.Status = 'Completed' AND Visit.ActualVisitStartTime = MAX(ActualVisitStartTime) |
| Quantity | The quantity from the last account visit. | SUM(SalesOrderProductVisit. AllocatedQuantity) WHERE Visit.Status = 'Completed' AND Visit.ActualVisitStartTime = MAX(ActualVisitStartTime) |
| Products Sold | The number of products sold during the last visit. Measures product breadth in orders. | COUNTD(SalesOrderProductVisit. Product) WHERE Visit.Status = 'Completed' AND Visit.ActualVisitStartTime = MAX(ActualVisitStartTime) |
| Non-Distributed Product | Products not distributed to locations. Measures distribution coverage and identifies gaps. | COUNTD(RetailVisitKPI.Product) WHERE IsLastVisit = true AND SurveyCategory = 'Distribution' AND IndicatorDataTypeName = 'Toggle' AND ActualValue = 'NotDistributed' |
| Facing Non-Compliant Product | Products with shelf facing non-compliance. Measures planogram execution at retail. | COUNTD(RetailVisitKPI.Product) WHERE IsLastVisit = true AND SurveyCategory = 'Facing' AND IndicatorDataTypeName = 'Decimal' AND ActualValue ≠ TargetValue |
| Pricing Non-Compliant Product | Number of products with price compliance issues. Used for monitoring retail pricing execution across accounts, products, and locations. | COUNTD(RetailVisitKPI.Product) WHERE IsLastVisit = true AND SurveyCategory = 'Price' AND IndicatorDataTypeName = 'Decimal' AND ActualValue ≠ TargetValue |
| Out-of-Stock Product Count | Number of out-of-stock products. Essential for supply chain and inventory management. | COUNTD(RetailVisitKPI.Product) WHERE IsLastVisit = true AND SurveyCategory = 'Distribution' AND IndicatorDataTypeName = 'Toggle' AND ActualValue = 'OutOfStock' |