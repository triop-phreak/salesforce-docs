---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5afe24678fbfdce8b72f211c00c4dddabe58c2edfd9520970f173309e1aad20
title: CanHaveLabelsSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/canhavelabelssortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/canhavelabelssortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 42f25be2641e4ca889e9d51fb6dbbbecc2d2d41efde1d66e43a66121fee1a7d4
---
_menu_ Types

INPUT\_OBJECT

# CanHaveLabelsSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CanHaveLabelsSortOrder {  - # GraphQL field to sort on - field: [CanHaveLabelsOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/canhavelabelsorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone