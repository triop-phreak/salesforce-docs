---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ded29a624fddd96d718254eccb87672ad6829a587132ba01a8c3941c977fa1d
title: ListViewRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-listviewrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6c7763e4dbb9cf648339b9e8e274522a1c790f0bb1598196f49303f79e47132
products:
  - Salesforce Platform
---

# ListViewRecord

Represents a single row in a list view.

The `ListViewRecord` object is a member of the [`ExecuteListViewResult`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistviewresult.md#executelistviewresult) object and has these properties.

| Name      | Type                                                                                    | Description                                                                                                                                                                                                                                                                                                                                     |
| --------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `columns` | [ListViewRecordColumn](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewrecordcolumn.md#listviewrecordcolumn)[] | The columns and their values for the record. The record data columns are returned in the same order as metadata and describe columns. For any data column that’s obtained by using `ExecuteListViewResult.getRecords()[0].getColumns[index]`, the corresponding describe column can be obtained with `ExecuteListViewResult.getColumns[index]`. |
