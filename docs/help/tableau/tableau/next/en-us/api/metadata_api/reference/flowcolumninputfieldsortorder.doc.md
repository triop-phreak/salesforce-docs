---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c1f355b03013748bee41bfeeccc7d436907c922a1bb70ad415eefef142abf23
title: FlowColumnInputFieldSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowcolumninputfieldsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumninputfieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3d917dc63eaa5a01d5414bd55a86b3595c53884c9743b0bd0d429fc7795b7356
---
_menu_ Types

INPUT\_OBJECT

# FlowColumnInputFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FlowColumnInputFieldSortOrder {  - # GraphQL field to sort on - field: [FlowColumnInputFieldOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumninputfieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")