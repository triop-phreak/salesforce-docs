---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 236f389d58d74fe5d63414c101d60f15159bdb27c6b8404025fd82de283c96f2
title: QueryLocator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-query-querylocator.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-querylocator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3118c20796bdb7dbae38c87875acf69fe9c725d89651c73499ff00e8bee7cea
products:
  - Salesforce Platform
---

# QueryLocator

A string returned in QueryResult and used in `queryMore()` to find and retrieve additional query results. Represents a server-side cursor.

When results for a large or complex query can’t be returned in a single batch, one or more server-side cursors and corresponding query locators are automatically created. A cursor marks the location of additional query results in the database, and a query locator finds the cursor.

A new `queryLocator` is returned in the [QueryResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-queryresult.md) object when there are more records than can be returned by a `query()` or `queryMore()` call. To get the next set of results, follow up with a subsequent `queryMore()` call using the most recently returned query locator value. Use each `queryLocator` value only one time.

You can't use `queryLocator` with queries that access a custom metadata type.

For invalid query locators, the API returns the fault element `InvalidQueryLocatorFault` and a possible [extended error code](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#extendederrorcode) with additional information.

**See Also**

- [QueryResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-queryresult.md)
- [Core Data Types Used in API Calls](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
- [SOQL and SOSL Limits for Search Queries](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_soslsoql.htm)
