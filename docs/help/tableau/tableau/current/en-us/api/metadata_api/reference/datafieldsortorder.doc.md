---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c316c75e7f40c0527c016a143a603626b29e93abe3d1df6d70f0c27a05eb1e39
title: DataFieldSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/datafieldsortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/datafieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f8080ffcb142992bd626112318da4bdc7fdee933255aecd163d37755e314b486
---
_menu_ Types

INPUT\_OBJECT

# DataFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input DataFieldSortOrder {  - # GraphQL field to sort on - field: [DataFieldOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/datafieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone