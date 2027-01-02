---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b9e87d195bda4667ea029d07109b2cec61f419413dfa712612907ba49056ada
title: DataFieldSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/datafieldsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datafieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f5aed3bafe21d1aad678482027ed6a5c3c547a00a908f96237b77bc38bb6d212
---
_menu_ Types

INPUT\_OBJECT

# DataFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input DataFieldSortOrder {  - # GraphQL field to sort on - field: [DataFieldOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datafieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone