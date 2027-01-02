---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfb2544abcdeb700737755990b4e29984d5636e49e24805a1d5c1fa60f6abada
title: CloudFileSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/cloudfilesortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/cloudfilesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 7ee3718e91bf96e75e62c062d4731cbdecbaf162ac2ceb97b316bfa7744534fd
---
_menu_ Types

INPUT\_OBJECT

# CloudFileSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CloudFileSortOrder {  - # GraphQL field to sort on - field: [CloudFileOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/cloudfileorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")