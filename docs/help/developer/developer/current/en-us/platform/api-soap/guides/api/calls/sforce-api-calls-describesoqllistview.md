---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64892e69a711efeace2762b8305725654e08f90bf8c4a60328f64605c2438db1
title: DescribeSoqlListView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesoqllistview.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3396239fea7f7b552e5b99c90d4cbd149222fe369f0dd2ceeb23dcf788f90cbb
products:
  - Salesforce Platform
---

# DescribeSoqlListView

Contains information about the specified list view, including the columns, sObject type, and SOQL query.

The `DescribeSoqlListView` object has these properties.

| Name              | Type                                                                                                 | Description                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `columns`         | [ListViewColumn](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewcolumn.md#listviewcolumn)[]                                | The columns that are returned by the list view query.                                                                                          |
| `id`              | ID                                                                                                   | The list view’s fully qualified ID.                                                                                                            |
| `orderBy`         | [ListViewOrderBy](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listvieworderby.md#listvieworderby)[]                             | A list of fields to sort results by, the sort order, and the position to which null values must be sorted.                                     |
| `query`           | string                                                                                               | The fully composed SOQL query for the list view.                                                                                               |
| `relatedEntityId` | ID                                                                                                   | The ID of the campaign, if a campaign scope was used.                                                                                          |
| `scope`           | string                                                                                               | A [`filterScope`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_listview.htm) to use for limiting the results. |
| `scopeEntityId`   | ID                                                                                                   | The ID of the queue or price book, if a queue or price book scope was used.                                                                    |
| `sobjectType`     | string                                                                                               | The object associated with the list view.                                                                                                      |
| `whereCondition`  | [SoqlWhereCondition](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistview-soqlwherecondition.md#soqlwherecondition) | Filter conditions on the list view. Filter conditions provide an additional level of control over which records get shown in the list view.    |

**See Also**

- [https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_using_scope.htm](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_using_scope.htm)
