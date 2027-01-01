---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eea7f4970e97cbc020a3a1c29d28d0413cc02f9e084f05b8a8a2a2cc4db829c5
title: Columns and Rows in Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataset_columns_and_rows.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataset_columns_and_rows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78621b6c55bbeaaca25b9a36aac30cf865a3177e68462ff3d4c2549a50bfad75
description: A dataset is analogous to a table in a database. It organizes data by columns and rows.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Columns and Rows in Datasets

A dataset is analogous to a table in a database. It organizes data by columns and rows.

A dataset stores data in a file storage system, where data is organized by strings (dimensions) and numbers (measures). To make it easier to visualize, you can think of a dataset as a table, where the fields are columns and the values are rows.

![The dataset has six columns and eight rows.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataset_as_table.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note In a dataset, columns are analogous to fields in Salesforce objects and rows are analogous to records. However, when talking about datasets, we always use the terms column and row.

- A _column_ represents a category of information, such as an opportunity source or account name. Each column has a name, a data type, and other properties.
- A _row_ represents an instance of data in the dataset. Rows can contain transactional data, such as individual invoices, or they can contain summary data, such as weekly invoice totals. What’s important is that rows in a dataset must contain the same level of granularity, such as all invoice transactions or all weekly totals, rather than mixed levels.