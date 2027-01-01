---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed550f19ad7da68536b673ed0b10518ff2209f0be9ebda8c42d5611391ded91b
title: Dataset Columns in a Predicate Expression
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_datasets_predicate_datasetcolumns.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_datasetcolumns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 830204f98159b01d2e3ef4d7af3e1e8cf524f0f6e4a22877a24e20dc50fbe6c1
description: You include at least one dataset column as part of the predicate expression.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Dataset Columns in a Predicate Expression

You include at least one dataset column as part of the predicate expression.

Consider these requirements for dataset columns in a predicate expression.

- Column names are case-sensitive.
- Column names must be enclosed in single quotes ('). For example, `'Region' == "South"`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note A set of characters in double quotes is treated as a string rather than a column name.
- Single quotes in column names must be escaped. For example, `'Team\'s Name' == "West Region Accounts"`