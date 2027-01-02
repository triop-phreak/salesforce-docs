---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4faa3f22b70ced184a4b913bc656ec3d2ce519d7cce1134145d7727fb8850c8
title: ListViewOrderBy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-listvieworderby.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listvieworderby.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb6c3da8ce67c1d61d1e4c2b579df56da35c6b31e1cbcbbe7d5e9e6e8914c88f
products:
  - Salesforce Platform
---

# ListViewOrderBy

To determine the order in which records are returned from a list view, use the ListViewOrderBy object with `executeListView()`.

The ListViewOrderBy object is returned by the [`describeSoqlListViews()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviews.md#describesoqllistviews) call, is an optional input to the [`executeListView()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistview.md) call, and has these properties.

| Name              | Type                 | Description                                                                                                      |
| ----------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `fieldNameOrPath` | string               | The field name or SOQL path of the field on which to sort the records.                                           |
| `nullsPosition`   | orderByNullsPosition | An enumerated value that determines where nulls are sorted in the results:<ul><li>first</li><li>last</li></ul>   |
| `sortDirection`   | orderByDirection     | An enumerated value that determines the sort order of the results:<ul><li>ascending</li><li>descending</li></ul> |
