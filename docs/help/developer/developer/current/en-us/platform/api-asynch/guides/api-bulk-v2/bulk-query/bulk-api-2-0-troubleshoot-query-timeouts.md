---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2960ef8d4d504851ad626b3baa05e3e76e9b8d1c47b26c0e7a3f881c53f7f2e9
title: Troubleshooting Query Timeouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/bulk-query/bulk-api-2-0-troubleshoot-query-timeouts.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0-troubleshoot-query-timeouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5993be1d265b88e802741aad69258844ea317db3509aa635ae1a89d4819fbad5
products:
  - Salesforce Platform
---

# Troubleshooting Query Timeouts

To troubleshoot timeout errors in Bulk API 2.0 query operations, apply additional filter criteria.

If you use a SOQL query with the `ORDER BY` clause, and you experience query time outs, then remove the `ORDER BY` clause before any subsequent troubleshooting. Use of `ORDER BY` in a Bulk 2.0 query disables PKChunking for the query. With PKChunking disabled, the query takes longer to execute, and potentially results in query timeouts.

**See Also**  


-   [Salesforce Object Query Language (SOQL) Reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql.htm)
-   [Errors](https://developer.salesforce.com/docs/platform/api-asynch/reference/bulk-api-2-0-errors.md)

