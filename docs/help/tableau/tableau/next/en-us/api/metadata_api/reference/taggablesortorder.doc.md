---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d06565ed7d3e1299b4382a9aae5ec784d425daf0d1eaebc2c2ad1f198c40ad6
title: TaggableSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/taggablesortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/taggablesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: decb711f4809c83fe214ab8b2a69d9a1db84b2fa885030762a064e3c6587b3a4
---
_menu_ Types

INPUT\_OBJECT

# TaggableSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input TaggableSortOrder {  - # GraphQL field to sort on - field: [TaggableOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/taggableorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Tag_A tag associated with content items_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tag.doc.html "Tag - A tag associated with content items")