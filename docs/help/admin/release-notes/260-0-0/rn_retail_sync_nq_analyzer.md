---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df79f61ce9e38880c82af11b1b02d6c3fd40e5a513e2f18ef50a2b8aae3339e1
title: Diagnose Sync Performance Easily with Named Query Analyzer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_retail_sync_nq_analyzer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_sync_nq_analyzer.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e91bdf460b507fc323dd940fd234e48fddeb29e6b677b6a886eb068da9aa4b5c
description: Get a clear view of the execution of complex named queries and the handling of large data volumes in the Named Query Analyzer tool. Admins can use this tool to spot sync configuration issues and take steps to resolve them.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Diagnose Sync Performance Easily with Named Query Analyzer

Get a clear view of the execution of complex named queries and the handling of large data volumes in the Named Query Analyzer tool. Admins can use this tool to spot sync configuration issues and take steps to resolve them.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud.

**How:** To show the NQ Analyzer button in the application, turn on the **Display Named Query Analyzer Tool** setting in Sync Settings. From the Sync Configuration tab, click Named Queries. On the Named Queries page, click **NQ Analyzer**. On the Named Query Analyzer page, review the hierarchy of named queries and the number of SOQL queries that were run for the named query. You can run ‌queries for a specific user context or client app ID. Click a named query tree to open a detailed view of how the query was run.

#### See Also

- [Salesforce Help: Diagnose Sync Issues with the Named Query Analyzer](https://help.salesforce.com/s/articleView?id=ind.se_concept_named_query_analyzer.htm&language=en_US)