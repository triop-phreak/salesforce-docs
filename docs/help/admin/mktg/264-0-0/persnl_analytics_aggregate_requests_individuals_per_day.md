---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07373a37c54f3933f8f48900f9a7359fe82b1b4b9a954b1ae6d7748e2c6fb301
title: Aggregate the Requests Served to Individuals per Day
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_aggregate_requests_individuals_per_day.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_aggregate_requests_individuals_per_day.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3431c1cb122cfef6d0d9f0edfc06fa5eb171b3cdab8bb10b34745fee15810f58
description: This query gets the number of requests served and how many individuals received those requests on a daily basis.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Aggregate the Requests Served to Individuals per Day

This query gets the number of requests served and how many individuals received those requests on a daily basis.

```
SELECT
DATE_TRUNC('day',RequestDateTime__c) as Day,
COUNT(DISTINCT PersonalizationRequestId__c) as NumRequests,
COUNT(DISTINCT IndividualId__c) as UniqueIndividuals
FROM
PersonalizationLog__dlm
GROUP BY
1
ORDER BY
1
```