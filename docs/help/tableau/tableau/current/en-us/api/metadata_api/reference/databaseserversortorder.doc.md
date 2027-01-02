---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bb39af83f7843084ce3df56ad38a4f16699d8078d078e094c9918d4983b080a
title: DatabaseServerSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/databaseserversortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserversortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: fc3a78d5119a0c6e9fe7c127e051fb512076389f4dc8c1ab72eab62956220edb
---
_menu_ Types

INPUT\_OBJECT

# DatabaseServerSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input DatabaseServerSortOrder {  - # GraphQL field to sort on - field: [DatabaseServerOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/databaseserverorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")