---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfb44506c1468e2a20cbb3defc6d2bedb013c79208ad102bf1616ae3f5f41ba2
title: TagOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tagorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tagorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 062e9868dbc9010a8ac1c8d37a0fb1d095bbedc0a8b773221ea40ae14aab4a55
---
_menu_ Types

ENUM

# TagOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum TagOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [TagSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/tagsortorder.doc.html "TagSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")