---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed326b71bb6dbe1f6adb4c82bd84a2aa9a9a6ff22eb8f067637eaff5e006ecf1
title: DatabaseServerSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/databaseserversortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/databaseserversortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8fdbaa92ae7c30cbd9fcf8376bb4f952363a9855e7830b1a37e3924d36a095a3
---
_menu_ Types

INPUT\_OBJECT

# DatabaseServerSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input DatabaseServerSortOrder {  - # GraphQL field to sort on - field: [DatabaseServerOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/databaseserverorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")