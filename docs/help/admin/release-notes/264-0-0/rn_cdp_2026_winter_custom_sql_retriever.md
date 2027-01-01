---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db27280228ca60c3891b37faa2b4ca50980e0a81b502616f0360f07943c0297d
title: Build Data 360 Retrievers with Custom SQL Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_custom_sql_retriever.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_custom_sql_retriever.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9edd99ebbddd61e741c0027d29fa72581eff201437f3bd7c52ff652a540a8d2c
description: Define, test, and create retrievers with SQL queries directly in the retriever user interface (UI) without switching between the Query Editor, Apex, and Prompt Builder. Use parameterized queries to build reusable retrievers and query other Data 360 objects such as data model objects (DMO), data lake objects (DLO), and Calculated Insights in the retriever UI.
products:
  - Cross Cloud
release: "264"
---
# Build Data 360 Retrievers with Custom SQL Queries

Define, test, and create retrievers with SQL queries directly in the retriever user interface (UI) without switching between the Query Editor, Apex, and Prompt Builder. Use parameterized queries to build reusable retrievers and query other Data 360 objects such as data model objects (DMO), data lake objects (DLO), and Calculated Insights in the retriever UI.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in October 2026.

**Why:** Agent developers get a dedicated experience to programmatically build and test retrievers before deploying them in agents, cutting out tool-switching and letting you validate query logic earlier in development.

**How:** To build a custom SQL retriever, go to the AI Models tab in Data 360, select **Retrieve**, and then **New Retriever**. Select **Custom SQL Retriever** as the type and then define your query and parameters.