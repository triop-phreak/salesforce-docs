---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca9ab2dd6acb9004fc65119298eee5cce0e7ebe29db2075a5959f9745a565696
title: ListViewColumn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-listviewcolumn-object.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-listviewcolumn-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a02b82a81b4840c86ba19a9003820feb36681ed8a70fc2084124dd87e6e565
products:
  - Salesforce Platform
---

# ListViewColumn

Contains metadata about a single list view column.

The ListViewColumn object is returned by the [`describeSoqlListViews()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviews.md#describesoqllistviews) and [`executeListView()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executelistview.md#executelistview) calls. ListViewColumn has these properties.

| Name              | Type                                                                                                                           | Description                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ascendingLabel`  | string                                                                                                                         | The localized type-specific label for sorting the column in ascending order. For example: “A-Z” for a text field, or “Low to High” for a numeric field. Set to null if the column isn’t sortable. |
| `descendingLabel` | string                                                                                                                         | The localized type-specific label for sorting the column in ascending order. For example: “Z-A” for a text field, or “High to Low” for a numeric field. Set to null if the column isn’t sortable. |
| `fieldNameOrPath` | string                                                                                                                         | The field name or SOQL field path for the column.                                                                                                                                                 |
| `hidden`          | boolean                                                                                                                        | If true, specifies that the column isn’t displayed, and is present only to support the display of other columns or other client-side logic.                                                       |
| `label`           | string                                                                                                                         | The localized display label for the column.                                                                                                                                                       |
| `searchable`      | boolean                                                                                                                        | Whether the column is searchable.                                                                                                                                                                 |
| `selectListItem`  | string                                                                                                                         | The SOQL SELECT item for the column. The item can differ from the field name or path, due to display formatting (for example, toLabel for picklists).                                             |
| `sortDirection`   | orderByDirection                                                                                                               | An enumerated value, one of the following if the column is sortable:<ul><li>ascending</li><li>descending</li></ul>Set to null if the column isn’t sortable.                                       |
| `sortIndex`       | int                                                                                                                            | The zero-based index that indicates the column’s position within a multilevel sort, or null if the records aren’t sorted by the column.                                                           |
| `sortable`        | boolean                                                                                                                        | Whether the column is sortable, in which case it can be referenced in the ExecuteListView orderBy parameter.                                                                                      |
| `type`            | [FieldType](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_field_types.htm#meta_type_fieldtype) | The column data type.                                                                                                                                                                             |
