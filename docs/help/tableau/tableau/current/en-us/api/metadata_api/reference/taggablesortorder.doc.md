---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4001d22210a2f0824ca7950fb914b13779dc74ed2a8fa1b4614540008588fbfb
title: TaggableSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/taggablesortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/taggablesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 960fa1f2e595cfb277b2fdc07b80d4056281ff5c61edab8f7757a3cdbdea7768
---
_menu_ Types

INPUT\_OBJECT

# TaggableSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input TaggableSortOrder {  - # GraphQL field to sort on - field: [TaggableOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/taggableorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Tag_A tag associated with content items_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tag.doc.html "Tag - A tag associated with content items")