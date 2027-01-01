---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2d081f92d94a15e46d2c0c82cbaad20fa7fffc472384af2bd542ac6466162bb
title: Connect and Visualize Data 360 Data with Microsoft Power BI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_query_power_bi.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_query_power_bi.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18b9ba6856723a0c2a1f8719c58d5550f3c15f5168028f5ce9fca941013e542f
description: Access and analyze your Data 360 data directly within Microsoft Power BI Desktop and Gateway with the Power BI Connector for Salesforce Data 360. Execute read-only SQL queries to retrieve data so you can easily build dashboards. This connector eliminates the need for complex workarounds that require external systems.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Connect and Visualize Data 360 Data with Microsoft Power BI

Access and analyze your Data 360 data directly within Microsoft Power BI Desktop and Gateway with the Power BI Connector for Salesforce Data 360. Execute read-only SQL queries to retrieve data so you can easily build dashboards. This connector eliminates the need for complex workarounds that require external systems.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available in March 2026.

**Why:** Previously, connecting Microsoft Power BI to Data 360 often required complex workarounds. The new connector provides a direct, secure, and high-performance connection that streamlines data access.

**How:** Download and install the Power BI Connector for Salesforce Data 360 for Windows. In the ODBC Data Source Name (DSN), configure your connection details, including your Salesforce authentication credentials (Login URL, Salesforce Access Token and Tenant Endpoint). Then, in Microsoft Power BI, use the Get Data feature to select the source and connect to your Data 360 instance.

#### See Also

- [Get Started with the Power BI Connector for Data 360](https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/data-cloud-odbc.html)