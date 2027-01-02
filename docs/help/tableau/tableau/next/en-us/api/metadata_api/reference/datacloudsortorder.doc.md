---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9da5cde5d22a2af173473f0abc9370d61d7d26b2f64619199bda6e031b86cf5b
title: DataCloudSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/datacloudsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datacloudsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 29bbbd42e79bf64ceb3a40aa0da387421009dee4e75005608839c0eb65b4a744
---
_menu_ Types

INPUT\_OBJECT

# DataCloudSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input DataCloudSortOrder {  - # GraphQL field to sort on - field: [DataCloudOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datacloudorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")