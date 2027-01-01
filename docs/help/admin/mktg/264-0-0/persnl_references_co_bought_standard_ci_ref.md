---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e168497fc2879c09d155293b1be4178462808a881a3b9afebbea8ad8ec6ac6e8
title: Co-Bought Standard Insight for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_references_co_bought_standard_ci_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_references_co_bought_standard_ci_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40802e2878bd79533513b80d9bada79f63860e5682962d60aa84f4d0da90de59
description: This insight determines products purchased along with the product currently being viewed.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Co-Bought Standard Insight for Products

This insight determines products purchased along with the product currently being viewed.

When creating this insight, use the instructions in [Create a Calculated Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US) in Data 360 documentation. You can then add the insight to the Salesforce Personalization near real-time item data graph.

```
SELECT
     ssot__GoodsProduct__dlm.ssot__Id__c as p1__c,
     Table2.productId__c as p2__c,
     SUM(Table2.count__c) as countP2__c
FROM
(
     SELECT 
          ssot__SalesOrderProductEngagement__dlm.ssot__ProductId__c as      
          productId__c,
          ssot__ProductOrderEngagement__dlm.ssot__Id__c as orderNumber__c,
          count(ssot__SalesOrderProductEngagement__dlm.ssot__Id__c) as 
          count__c
FROM 
     ssot__SalesOrderProductEngagement__dlm
JOIN 
     ssot__ProductOrderEngagement__dlm
ON 
     ssot__ProductOrderEngagement__dlm.ssot__Id__c =      
     ssot__SalesOrderProductEngagement__dlm.ssot__ProductOrderEngagementId__c
GROUP BY
     ssot__ProductOrderEngagement__dlm.ssot__Id__c,
     ssot__SalesOrderProductEngagement__dlm.ssot__ProductId__c
) as Table1
JOIN
(
     SELECT 
          ssot__SalesOrderProductEngagement__dlm.ssot__ProductId__c as 
          productId__c,
          ssot__ProductOrderEngagement__dlm.ssot__Id__c as orderNumber__c,
          count(ssot__SalesOrderProductEngagement__dlm.ssot__Id__c) as 
          count__c
FROM 
     ssot__SalesOrderProductEngagement__dlm
JOIN 
     ssot__ProductOrderEngagement__dlm
ON 
     ssot__ProductOrderEngagement__dlm.ssot__Id__c =    
     ssot__SalesOrderProductEngagement__dlm.ssot__ProductOrderEngagementId__c
GROUP BY
     ssot__ProductOrderEngagement__dlm.ssot__Id__c,
     ssot__SalesOrderProductEngagement__dlm.ssot__ProductId__c
) as Table2
ON 
     Table1.orderNumber__c = Table2.orderNumber__c
JOIN 
     ssot__GoodsProduct__dlm
ON 
     ssot__GoodsProduct__dlm.ssot__Id__c = Table1.productId__c
WHERE 
     Table1.productId__c <> Table2.productId__c
GROUP BY 
     ssot__GoodsProduct__dlm.ssot__Id__c,
     Table2.productId__c
```