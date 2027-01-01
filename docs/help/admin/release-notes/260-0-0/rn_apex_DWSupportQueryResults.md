---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07a884b3aa328406b1e06a511de4b640f593b99048b70e812ff773a7622c8d41
title: Use DataWeave in Transformations with Nested SOQL Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_apex_DWSupportQueryResults.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_DWSupportQueryResults.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a7ea8e7ad5e5f7fffe77b09e07b6a16235e2e89d01d9a37fee0ed8e3dd65cd0
description: DataWeave supports nested SOQL queries, which improves development time and enables easy integration and efficiency with your transformations. We delivered this feature due to your idea on IdeaExchange.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use DataWeave in Transformations with Nested SOQL Queries

DataWeave supports nested SOQL queries, which improves development time and enables easy integration and efficiency with your transformations. We delivered this feature due to your idea on IdeaExchange.

**Where:** This feature is available in API version 66.0 and later. This feature is available in Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** Previously, when performing transformations involving subqueries or nested SOQL queries with parent-child relationships, Apex failed with a DataWeaveScriptException.

#### See Also

- [_Idea Exchange_: Add Support for Nested SOQL Queries in DataWeave](https://ideas.salesforce.com/s/idea/a0BHp000019OkXyMAK/add-support-for-nested-soql-queries-in-datawave)