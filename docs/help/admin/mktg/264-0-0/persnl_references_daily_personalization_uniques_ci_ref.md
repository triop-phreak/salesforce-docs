---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88010d878b66e9a1781bbcc1069d3741e5c8d0808b23c354e72abc1ccca9eda8
title: Daily Personalization Uniques Calculated Insight
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_references_daily_personalization_uniques_ci_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_references_daily_personalization_uniques_ci_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c79e00fdd353278f6c1d5bb26250ec22f14a89783df09a7b5a7cf78593b2ea83
description: Personalization Intelligence Analytics requires the daily personalization uniques calculated insight.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Daily Personalization Uniques Calculated Insight

Personalization Intelligence Analytics requires the daily personalization uniques calculated insight.

## Object Parameters

- Required name: DailyPersonalizationUniques
- Required API name: DailyPersonalizationUniques\_\_cio

## Insight Expression

```
SELECT 
   DATE_ADD(ssot__PersonalizationLog__dlm.ssot__RequestDateTime__c,0) as RequestDate__c, 
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__IndividualId__c) as NumUniqueIndividuals__c,    APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__PersonalizationRequestId__c) as NumRequests__c,
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__PersonalizationId__c) as NumPersonalizationRequests__c,
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__ContentObjectAPIName__c) as NumUniqueRecordTypes__c,
   APPROX_COUNT_DISTINCT(ssot__PersonalizationLog__dlm.ssot__ContentObjectRecordId__c) as NumUniqueRecords__c
FROM
   ssot__PersonalizationLog__dlm
GROUP BY
   RequestDate__c
```