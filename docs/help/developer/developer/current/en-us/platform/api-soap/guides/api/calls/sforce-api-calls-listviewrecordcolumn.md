---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60c471f2e4d3262c80d4605f80667ee506fa75a15c7b1eb953b6d2d8663be59f
title: ListViewRecordColumn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-listviewrecordcolumn.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewrecordcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4e1b79a607c8729817cb6a32201fa8fa651e7de7840c2cbc4b0f248eb0e7fee
products:
  - Salesforce Platform
---

# ListViewRecordColumn

Represents a single cell in a row from a list view.

The `ListViewRecordColumn` object is one cell (column) of a [`ListViewRecord`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewrecord.md#listviewrecord) row and has these properties.

| Name              | Type   | Description                                                                                             |
| ----------------- | ------ | ------------------------------------------------------------------------------------------------------- |
| `fieldNameOrPath` | string | The field name or SOQL field path for the column.                                                       |
| `value`           | string | The contents of the record for a certain column, localized if appropriate, or null if there’s no value. |
