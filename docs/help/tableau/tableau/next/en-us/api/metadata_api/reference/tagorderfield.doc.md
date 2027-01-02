---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e37402dfb0131ef124e0f28ea7c80c7b530020cb30149bf4e35c9b5fdf94a2e1
title: TagOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/tagorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tagorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 63c8b46a4e88e417cd70f0b36f557be076353a9d475ba882fc9efa935ab88c6e
---
_menu_ Types

ENUM

# TagOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum TagOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [TagSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tagsortorder.doc.html "TagSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")