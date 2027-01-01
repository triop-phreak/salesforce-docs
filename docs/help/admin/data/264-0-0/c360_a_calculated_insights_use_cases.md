---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36f7c5759ba2ee2c1369b98d91ebd3eef12d98abb53769fa46b00883e603a183
title: SQL Use Cases for Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_calculated_insights_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7745586049d80fa55edb6d4c239b81cae1ec338e72a02eacee9e0aa6249346e
description: Use these Data 360 SQL examples to create calculated insights for marketing, sales, and service use cases.
products:
  - Data 360
release: "264"
---
# SQL Use Cases for Insights

Use these Data 360 SQL examples to create calculated insights for marketing, sales, and service use cases.

Use these Data 360 SQL examples to create calculated insights for marketing, sales, and service use cases.

![Segment on Email Engagement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Segment on Email Engagement

Use the `FILTER` clause to return opens and clicks as separate measures from one SQL expression.

```sql
SELECT "ds1_EmailEngagement__dlm"."IndividualId__c" AS "IndividualId__c",
  COUNT(*) FILTER (WHERE "ds1_EmailEngagement__dlm"."EngagementChannelActionId__c" = 'open') AS "Opens_Last30d__c",
  COUNT(*) FILTER (WHERE "ds1_EmailEngagement__dlm"."EngagementChannelActionId__c" = 'click') AS "Clicks_Last30d__c"
FROM "ds1_EmailEngagement__dlm"
WHERE "ds1_EmailEngagement__dlm"."EngagementDateTm__c" >= DATE_ADD('day', -30, CURRENT_DATE())
GROUP BY "IndividualId__c"
```

![Analyze Deal Size Variation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Analyze Deal Size Variation

Use `PERCENTILE_CONT` and `STDDEV_POP` to compare median order value and order-value variation for each account.

```sql
SELECT
  std__BillToAccountId__c AS AccountId,
  COUNT(std__Id__c) AS Order_Count,
  PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY std__GrandTotalAmount__c) AS Median_Order_Value,
  STDDEV_POP(std__GrandTotalAmount__c) AS Order_Value_Volatility
FROM std__SalesOrderDmo__dlm
GROUP BY std__BillToAccountId__c
```

![Identify SLA Outliers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Identify SLA Outliers

Compare average case-resolution time with the 90th percentile to identify channels with unusually long-resolution-times.

```sql
SELECT
  "ssot__Case__dlm"."ssot__Origin__c" AS "Case_Origin__c",
  COUNT("ssot__Case__dlm"."ssot__Id__c") AS "Closed_Cases__c",
  AVG(DATEDIFF('day', "ssot__Case__dlm"."ssot__ClosedDateTime__c", "ssot__Case__dlm"."ssot__CreatedDate__c")) AS "Avg_Days_To_Close__c",
  PERCENTILE_CONT(0.9) WITHIN GROUP (
    ORDER BY DATEDIFF('day', "ssot__Case__dlm"."ssot__ClosedDateTime__c", "ssot__Case__dlm"."ssot__CreatedDate__c")) AS "P90_Days_To_Close__c"
FROM "ssot__Case__dlm"
WHERE "ssot__IsClosed__c" = 'true'
GROUP BY "ssot__Origin__c"
```

![Calculate Distance to a Store or Event](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Calculate Distance to a Store or Event

Use trigonometric functions to calculate the Haversine distance between each customer and a location. Use the resulting distance measure in segments.

```sql
SELECT "ssot__PartyId__c" AS "IndividualId__c",
  MIN(2 * 3959 * ASIN(SQRT(POWER(SIN((RADIANS("ssot__GeoLatitude__c") - RADIANS(33.7749)) / 2), 2)
  + COS(RADIANS(33.7749)) * COS(RADIANS("ssot__GeoLatitude__c"))
  * POWER(SIN((RADIANS("ssot__GeoLatitude__c") - RADIANS(33.7749)) / 2), 2)
  ))) AS "Miles_To_Nearest__c"
FROM "ssot__ContactPointAddress__dlm"
GROUP BY "ssot__PartyId__c"
```