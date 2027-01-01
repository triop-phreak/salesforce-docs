---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f393feadaa7953b5dfcf18449b9251b865a998789d2898566f4ac52eb0b049
title: Query Personalization Attribution by Personalization Point
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_query_personalization_attribution_by_personalization_point.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_query_personalization_attribution_by_personalization_point.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a41455301c1b54697f79592ea16bdbf80d2b3547242706d49cb6be0523067e48
description: This query shows attribution by personalization point over a specified date range. It includes the number of unique profiles, total number of clicks and attributed orders, and attributed revenue by date.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Query Personalization Attribution by Personalization Point

This query shows attribution by personalization point over a specified date range. It includes the number of unique profiles, total number of clicks and attributed orders, and attributed revenue by date.

```
SELECT 
AttributionDate__c,
PersonalizationDecision__c,
PersonalizationPoint__c,
Personalizer__c,
SUM(PersonalizationRequestCount__c) as personalization_requests,
SUM (UniqueProfileCount__c) as unique_individuals,
SUM (AttributedViewsCount__c) as views,
SUM (AttributedClicksCount__c) as clicks,
SUM (AttributedCartsCount__c) as carts,
SUM (AttributedOrdersCount__c) as orders,
SUM(AttributedOrdersCount__c) / NULLIF(SUM(AttributedViewsCount__c), 0)*100 as orderConversionRate,
SUM (AttributedRevenue__c) as revenue
FROM scm_PersonalizationPointViewAttribution__dlm
WHERE  AttributionDate__c >= date('2024-01-01') AND AttributionDate__c <= date('2024-04-01')
GROUP BY 1,2,3,4
ORDER BY AttributionDate__c ASC;
```