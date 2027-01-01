---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81b920714ba27236b2b1d3e74ec76b8691e7c494ac1ff8961c1507d14c8b63f5
title: Get Information About Personalization Pipeline Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_query_pipeline_request_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_query_pipeline_request_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce8cede201406c58c49e02f75eb3081a595ff8e4854168e89277303e2c220413
description: This query retrieves who made the request and when, the response time, and which content was returned.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Get Information About Personalization Pipeline Requests

This query retrieves who made the request and when, the response time, and which content was returned.

```
SELECT
substr(to_iso8601(RequestDateTime__c),1,19) as DateTime,
PersonalizationRequestId__c as PersonalizationRequestId,
IndividualId__c as IndividualId,
PersonalizationPointId__c as PersonalizationPoint,
ResponseTimeMillisecond__c as ResponseTime,
TargetObjectLabelText__c as TargetObjectLabel,
TargetObjectRecordId__c as TargetObjectRecordId
FROM
PersonalizationLog__dlm
WHERE
PersonalizationRequestId__c ='fcf77347-44c2-4e84-952f-10391a5a9df9'
```