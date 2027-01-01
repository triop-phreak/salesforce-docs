---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d6df1df3f555bd2a1cb70dca0843b33f673f4de0765d7ee7da8d178ea44e259
title: Product Top Sellers Standard Insight
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_references_product_sales_standard_ci_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_references_product_sales_standard_ci_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8fee4cbf7153e3029b6ab7314f4d9dff614b9c5ff27c802890b412c11b0a58e
description: This insight calculates the sum of products that have been sold. Salesforce Personalization uses the output from this insight to create a list of top-selling products. The Maximize Revenue objective-based recommender requires the provided SQL code in the calculated insight.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Product Top Sellers Standard Insight

This insight calculates the sum of products that have been sold. Salesforce Personalization uses the output from this insight to create a list of top-selling products. The Maximize Revenue objective-based recommender requires the provided SQL code in the calculated insight.

When creating this insight, use the instructions in [Create a Calculated Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US) in Data 360 documentation. You can then add the insight to the Salesforce Personalization near real-time item data graph.

```
SELECT
   ssot__GoodsProduct__dlm.ssot__Id__c as ProductId__c, SUM(ssot__SalesOrderProductEngagement__dlm.ssot__OrderedQuantity__c) as TotalSoldUnits__c from ssot__SalesOrderProductEngagement__dlm 
JOIN
   ssot__GoodsProduct__dlm
ON 
   ssot__SalesOrderProductEngagement__dlm.ssot__ProductId__c = ssot__GoodsProduct__dlm.ssot__Id__c group by ssot__GoodsProduct__dlm.ssot__Id__c
```

#### See Also

- [Configure the Top Sellers Standard Insight for Rule-Based Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_ci_standard_product_sales.htm&release=264.0.0&type=5 "Salesforce Personalization enables you to generate recommendations using controlled business logic. Using a rule-based recommender, you can provide recommendations for top selling, most viewed, co-bought, or co-browsed products, and much more. To rank and sort recommendable content, rule-based recommendations rely on inputs from calculated insights that you add to the item data graph.")