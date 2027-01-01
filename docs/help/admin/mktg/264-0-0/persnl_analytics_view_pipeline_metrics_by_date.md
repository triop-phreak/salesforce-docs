---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7105064471e37a52b65ed1ce649fd649b4735035da3e7a4d27215e88956fbbe
title: View Personalization Pipeline Metrics by Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_view_pipeline_metrics_by_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_view_pipeline_metrics_by_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22f0e97077b8f53a52125204dce64092e32a393bf38668f3d631695a6563be39
description: This query shows various pipeline metrics grouped by date, personalization point, and personalization decision over the selected date range.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# View Personalization Pipeline Metrics by Date

This query shows various pipeline metrics grouped by date, personalization point, and personalization decision over the selected date range.

The displayed metrics include:

- Number of personalization requests
- Number of unique individuals
- Total response time
- Number of contents returned within a personalized response
- Number of personalized responses provided to each individual

```
SELECT 
CAST(PersonalizationLog__dlm.RequestStartDateTime__c AS DATE) as RequestDate,PersonalizationPoint__dlm.Name__c as PersonalizationPoint,
PersonalizationDecision__dlm.Name__c as PersonalizationDecision,
approx_distinct(PersonalizationLog__dlm.PersonalizationId__c) as NumRequests,approx_distinct(PersonalizationLog__dlm.IndividualId__c) as UniqueIndividuals, SUM(PersonalizationLog__dlm.ResponseTimeMillis__c/COALESCE(NULLIF(PersonalizationLog__dlm.NumContentItems__c,0),1)) as TotalResponseTime,
SUM(PersonalizationLog__dlm.NumContentItems__c/COALESCE(NULLIF(PersonalizationLog__dlm.NumContentItems__c,0),1)) as NumContentItems
FROM PersonalizationLog__dlm 
 LEFT JOIN PersonalizationPoint__dlm   
 ON(PersonalizationLog__dlm.PersonalizationPointId__c = 
 PersonalizationPoint__dlm.Id__c) 
 LEFT JOIN PersonalizationDecision__dlm 
 ON(PersonalizationLog__dlm.PersonalizationDecisionId__c =  
 PersonalizationDecision__dlm.Id__c) 

GROUP BY 1,2,3
ORDER BY 1 DESC
```