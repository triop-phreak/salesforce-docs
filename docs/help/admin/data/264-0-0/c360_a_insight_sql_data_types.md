---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b90d9e3ab8f5502f8a81bc7c9a69aa6e78791ecef9ab40fdc1727bdd296357fe
title: Data Types for Insights SQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_insight_sql_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_insight_sql_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb45c005d5d89a3b2c66cdddea20d24c465a7c9f22d5e1cb4853b81d52032b46
description: When you define a calculated or streaming insight with SQL in Data 360, use the supported data types for your measures and dimensions. Measures are the numerical values you aggregate; dimensions are the qualitative fields you group by.
products:
  - Data 360
release: "264"
---
# Data Types for Insights SQL

When you define a calculated or streaming insight with SQL in Data 360, use the supported data types for your measures and dimensions. Measures are the numerical values you aggregate; dimensions are the qualitative fields you group by.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note For a calculated insight created with Data 360 SQL, cast each output field to a supported Data 360 storage type when the query result can exceed the storage range. Output values that exceed the storage range can cause the calculated insight job to fail.

## Measure Data Types

A measure is a numerical value enhanced by an aggregation function in an insight. Use one of these data types when you add a measure to an insight.

 
| Data Type | Notes |
| --- | --- |
| Currency | For insights created with legacy SQL, convert aggregate currency values to a single currency with `TRY_CONVERT_CURRENCY`. Currency data types aren't supported in Data 360 SQL calculated insights. |
| Integer | Whole number values with no decimal places. Use for counts or quantities that don't require fractional precision. |
| ListOfFloats | An ordered list of floating-point numbers. Use for vector or multi-value measures. |
| Number | Decimal (floating-point) values. Use for measures that require fractional precision. |
| Percent | Returns a number. For example, 50% + 1 = 51. |

## Dimension Data Types

A dimension is a qualitative field you use to categorize and group your measures. Use one of these data types when you add a dimension to an insight.

 
| Data Type | Notes |
| --- | --- |
| Boolean | True or false values. |
| Date | Includes timestamp. |
| DateOnly | Excludes timestamp. |
| Email | Returns data in text format when the insight uses a transform node. |
| Phone | Returns data in text format when the insight uses a transform node. |
| Text | String (character) values. |
| URL | Returns data in text format when the insight uses a transform node. |