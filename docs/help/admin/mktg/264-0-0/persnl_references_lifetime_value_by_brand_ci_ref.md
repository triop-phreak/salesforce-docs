---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eea663104c0ef360397b743add36fde0e1b31a6a71d515b6b6795a37d8bc899c
title: Lifetime Value by Brand and Category Calculated Insight
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_references_lifetime_value_by_brand_ci_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_references_lifetime_value_by_brand_ci_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0db5d5243e462255f4e03f9f9be6a063760280d716d9224e3a246dc110af20bd
description: This insight calculates a sum of the lifetime value. You can filter the insight by brand or category.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Lifetime Value by Brand and Category Calculated Insight

This insight calculates a sum of the lifetime value. You can filter the insight by brand or category.

When creating this insight, use the instructions in [Create a Calculated Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US) in Data 360 documentation. You can then add the insight to the Salesforce Personalization near real-time item data graph.

```
SELECT
   UnifiedIndividual__dlm.ssot__Id__c as unifiedindividualid__c, ssot__GoodsProduct__dlm.ssot__BrandId__c as Brand__c, ssot__GoodsProduct__dlm.ssot__PrimaryProductCategory__c as Category__c, 
   SUM(ssot__ProductOrderEngagement__dlm.ssot__NetOrderAmount__c) as ltv__c 
FROM 
   UnifiedIndividual__dlm 
JOIN
   IndividualIdentityLink__dlm 
ON
   UnifiedIndividual__dlm.ssot__Id__c = IndividualIdentityLink__dlm.UnifiedRecordId__c 
JOIN
   ssot__ProductOrderEngagement__dlm 
ON
   IndividualIdentityLink__dlm.SourceRecordId__c = ssot__ProductOrderEngagement__dlm.ssot__IndividualId__c 
JOIN
   ssot__SalesOrderProductEngagement__dlm 
ON 
   ssot__ProductOrderEngagement__dlm.ssot__Id__c = ssot__SalesOrderProductEngagement__dlm.ssot__ProductOrderEngagementId__c 
JOIN
   ssot__GoodsProduct__dlm 
ON
   ssot__GoodsProduct__dlm.ssot__Id__c = ssot__SalesOrderProductEngagement__dlm.ssot__ProductId__c 
GROUP BY
   unifiedindividualid__c, ssot__GoodsProduct__dlm.ssot__BrandId__c, ssot__GoodsProduct__dlm.ssot__PrimaryProductCategory__c
```