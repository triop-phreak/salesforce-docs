---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28d9ba6b90c133ad6e8978c9a36c2c899a1e0c7c36b79bac86cd07d94c592a62
title: DatabaseServersConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/databaseserversconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserversconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 5770386151621f6a2507576884f94ee19aa64db575afc0a926b8f8147cf28d13
---
_menu_ Types

OBJECT

# DatabaseServersConnection

Connection Type for DatabaseServer

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type DatabaseServersConnection {  - # List of nodes - nodes: [[DatabaseServer](https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserver.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")