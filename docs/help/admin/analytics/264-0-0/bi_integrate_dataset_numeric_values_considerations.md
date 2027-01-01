---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6499421bc7b47dcc8ff70988defa9c0612cfd46ff6d1d8966702a060f665abaf
title: Considerations for Numeric Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataset_numeric_values_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataset_numeric_values_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 847eddacd975033d0a4b3f5e236b3eaf7f28e2ae7efbb4dd6bd9e7060e4fd56b
description: Confirm that numeric values in a column are uniform in granularity and units. Inconsistencies can occur within a data source and after merging data from multiple data sources.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Considerations for Numeric Values

Confirm that numeric values in a column are uniform in granularity and units. Inconsistencies can occur within a data source and after merging data from multiple data sources.

- Use the same granularity. Don’t mix aggregate totals with transaction values in the same column. For example, if you have a column that contains invoice charges, make sure that the values in that column are all at the same level of detail: either the total invoice charge or charges for individual line items, but not both. Similarly, don’t mix values from different time intervals, such as weekly and monthly totals.
- Standardize on a single unit of measure. If a column contains numeric values represented by different units of measure, such as currencies, weights, or dimensions, consider creating a calculated column and converting those numbers into a common unit of measure. That way, you compare apples to apples, not apples to oranges to lemons.
- Use a consistent numeric precision or scale. If you have long numbers or numbers with many decimal places, consider creating a calculated column that simplifies the values by rounding or dividing by a multiple of 10.