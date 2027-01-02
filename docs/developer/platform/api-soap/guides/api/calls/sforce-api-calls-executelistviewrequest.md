---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6742bcb324d6f5bdbb876f1a48122a551019c3438578293d6268ae77de84049d
title: ExecuteListViewRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-executelistviewrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistviewrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74292509a7d744f1333159a6f1f8ec0ca4eb54146c3f2c7bef284d766f6ab4bc
products:
  - Salesforce Platform
---

# ExecuteListViewRequest

Use the `ExecuteListViewRequest` object with `executeListView()` to retrieve data, labels, and actions from a list view.

The `ExecuteListViewRequest` object has the following properties:

| Name                | Type                                                                     | Description                                           |
| ------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------- |
| `developerNameOrId` | string                                                                   | The list view’s ID or fully qualified developer name. |
| `limit`             | int                                                                      | The maximum number of records to return. Default: 25  |
| `offset`            | int                                                                      | The number of records to skip. Default: 0             |
| `orderBy`           | [ListViewOrderBy](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listvieworderby.md#listvieworderby)[] | The order in which to return the records.             |
| `sobjectType`       | string                                                                   | The API name of the sObject for the list view.        |
