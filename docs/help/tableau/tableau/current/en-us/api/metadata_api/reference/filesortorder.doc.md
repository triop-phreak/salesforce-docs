---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 249cc44259341f8e8295ff9b718bb7c751c7b0805797c7bbd486ae00630d4184
title: FileSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/filesortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/filesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8d7e7eae889080f8fdb7cd7d4affa2f38fee86f0ec1aa11e9e73e456b3140a71
---
_menu_ Types

INPUT\_OBJECT

# FileSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FileSortOrder {  - # GraphQL field to sort on - field: [FileOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/fileorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")