---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c872f4655a7a117629d23bad7101032c874d4c803e1f1ed44e60956babd3fd16
title: ColumnFieldsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/columnfieldsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/columnfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 62a59f9af1eaee8ae1e3db7bb78f9d2e59dfeafa4b644977ceafcc12c9131d7d
---
_menu_ Types

OBJECT

# ColumnFieldsConnection

Connection Type for ColumnField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type ColumnFieldsConnection {  - # List of nodes - nodes: [[ColumnField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/columnfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")