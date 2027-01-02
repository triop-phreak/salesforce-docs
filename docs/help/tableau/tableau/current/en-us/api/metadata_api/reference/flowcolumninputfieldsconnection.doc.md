---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4904890db96c9c742259527ea888ec46d89fb73e0e03ce7c4c9277efd67643c1
title: FlowColumnInputFieldsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowcolumninputfieldsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 31d73d0a5819f63734af22691f34be80de60efce9d679a6e3215d6e05fbd2303
---
_menu_ Types

OBJECT

# FlowColumnInputFieldsConnection

Connection Type for FlowColumnInputField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowColumnInputFieldsConnection {  - # List of nodes - nodes: [[FlowColumnInputField](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/current/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")