---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b49b135393edba7a1d3012338a5bda70dc316edd5e74ae8014e62367638e9e4
title: NodeOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/nodeorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/nodeorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 52a5c266cab313b92314979a80e4b7da8eea2f503b8a1f5b77e376be42e8677c
---
_menu_ Types

ENUM

# NodeOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum NodeOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [NodeSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/nodesortorder.doc.html "NodeSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")