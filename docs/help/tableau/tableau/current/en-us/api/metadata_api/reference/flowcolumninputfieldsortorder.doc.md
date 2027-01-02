---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbd71105575c5513b3ddffc5b4ec1af8d593165ac28cf1304088b497912c070f
title: FlowColumnInputFieldSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowcolumninputfieldsortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 35fa103386678abf243493caa8d8410b2fed1da1672a9f5422dac1ce0b0f7726
---
_menu_ Types

INPUT\_OBJECT

# FlowColumnInputFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FlowColumnInputFieldSortOrder {  - # GraphQL field to sort on - field: [FlowColumnInputFieldOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")