---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c9b44502f95bfd74208412049dfaea2b8cdb0f70abc23ddba2b71f3b3ee5770
title: ExecuteListViewResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-executelistviewresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistviewresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6edc58fd0c3d4789f19c7318af6b389158a2145a09589d626d94d3471c599747
products:
  - Salesforce Platform
---

# ExecuteListViewResult

Contains list view data that you retrieve programmatically.

To retrieve an `executeListViewResult` object, use the [`executeListView()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistview.md) call. The `executeListViewResult` object has the following properties:

| Name            | Type                                                                  | Description                                                     |
| --------------- | --------------------------------------------------------------------- | --------------------------------------------------------------- |
| `columns`       | [ListViewColumn](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewcolumn.md#listviewcolumn)[] | An array of the columns in the list view.                       |
| `developerName` | string                                                                | The list view’s fully qualified developer name.                 |
| `done`          | boolean                                                               | If `true`, indicates that all records have been returned.       |
| `id`            | ID                                                                    | The list view’s ID.                                             |
| `label`         | string                                                                | The display label of the list view.                             |
| `records`       | [ListViewRecord](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewrecord.md#listviewrecord)[] | An array of records that match the list view query.             |
| `size`          | int                                                                   | The number of records that are returned by the list view query. |
