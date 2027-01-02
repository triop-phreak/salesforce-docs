---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ad9b7c0c55b07b63fa3bf9f4d3acc8e00178552ddedb3617d1cf69ad510dff1
title: CertifiableSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/certifiablesortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/certifiablesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9604415d342f71032aae97793d60970aa2d2a5c2661cf360145da1614381311c
---
_menu_ Types

INPUT\_OBJECT

# CertifiableSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CertifiableSortOrder {  - # GraphQL field to sort on - field: [CertifiableOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/certifiableorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone