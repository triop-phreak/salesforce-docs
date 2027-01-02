---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27e9428dc1ec7d6751e9a9797d9ca608286b621cb4c7b29f6d9a8838a01502f7
title: ColumnFieldSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/columnfieldsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/columnfieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 71bc24698fd071edc42451e8dbb1530926521ed801731f5034b3d4ff18189fca
---
_menu_ Types

INPUT\_OBJECT

# ColumnFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input ColumnFieldSortOrder {  - # GraphQL field to sort on - field: [ColumnFieldOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/columnfieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")