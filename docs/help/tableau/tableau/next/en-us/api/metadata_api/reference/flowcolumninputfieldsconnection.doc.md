---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c47e18ff3c0d2921d8aa8765fb123b3b875af4ad8c31df850760f203d713b9a
title: FlowColumnInputFieldsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowcolumninputfieldsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumninputfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 7af56021fd68b9e87ddc8d66064facb5db1d9aca221e9a658686b0051ddebb7c
---
_menu_ Types

OBJECT

# FlowColumnInputFieldsConnection

Connection Type for FlowColumnInputField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowColumnInputFieldsConnection {  - # List of nodes - nodes: [[FlowColumnInputField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumninputfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")