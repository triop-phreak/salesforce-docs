---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 387367f5d372abe6647aa3e4e30d2f7ff4bc699130978eb2ba3fec1e93457ad4
title: DatabaseServersConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/databaseserversconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/databaseserversconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: ab0f772e6ff03e3d69e9a3f7a7f4f8df133aa3d0b55523f994f24284d8ac8152
---
_menu_ Types

OBJECT

# DatabaseServersConnection

Connection Type for DatabaseServer

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type DatabaseServersConnection {  - # List of nodes - nodes: [[DatabaseServer](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/databaseserver.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")