---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c21290e2366ef4056ee95b6bb48de01352c6fdd65800b0a378aad948fc2e187
title: GenericLabelSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/genericlabelsortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabelsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8a13af3a9d84a99f7e9dc1a6f536eb869c245e71e13e2c3f857e59cb9c83b95f
---
_menu_ Types

INPUT\_OBJECT

# GenericLabelSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input GenericLabelSortOrder {  - # GraphQL field to sort on - field: [GenericLabelOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabelorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")