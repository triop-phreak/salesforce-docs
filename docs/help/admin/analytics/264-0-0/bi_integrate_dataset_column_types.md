---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d52a4f33bce4ff44ed18dc4fac0230e604dafc503586caf1303dc245b6b6c0a0
title: Column Types in Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataset_column_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataset_column_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f12d50bc0216d5c934b698368a82bac54f52f4a629eaa643587dde1f45155069
description: "Datasets support the following column types: dates, dimensions, and measures."
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Column Types in Datasets

Datasets support the following column types: dates, dimensions, and measures.

 
| Type | Description |
| --- | --- |
| Date | Can be represented as a day, month, year, and, optionally, time. You can group, filter, and perform math on dates. |
| Dimension | A qualitative value that usually contains categorical information (text), such as Product Category, Lead Status, and Case Subject. Dimensions are useful for grouping and filtering your data. Unlike measures, you can’t perform math on dimensions. To increase query performance, CRM Analytics indexes all dimension columns in datasets. |
| Measure | A quantitative value that contains numerical data, such as revenue or exchange rate. You can do math on measures, such as calculating the total revenue or the minimum exchange rate. |