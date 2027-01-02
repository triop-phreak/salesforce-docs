---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5efdafb223570a3cb88e1875e69715a0a5144aafde3fdca51f24c8aadcef643b
title: FileSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/filesortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/filesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3b6dbe915beafbf539c02fa843c53dddce21ae414b388ade9def4dbaae8d0267
---
_menu_ Types

INPUT\_OBJECT

# FileSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FileSortOrder {  - # GraphQL field to sort on - field: [FileOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/fileorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")