---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f84bb0278a0c9769582c95f930bfc6655be2d39e2815823038c2e7f861ef50d
title: ColumnFieldsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/columnfieldsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 816855164b9e61ccb768c1db47e5bf6db447e2bef44d68a5261bbf8b3658ba12
---
_menu_ Types

OBJECT

# ColumnFieldsConnection

Connection Type for ColumnField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type ColumnFieldsConnection {  - # List of nodes - nodes: [[ColumnField](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")