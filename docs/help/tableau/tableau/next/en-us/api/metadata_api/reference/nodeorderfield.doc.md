---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dce157d417ef12e83d02403f8e1ab199e95a75491d67e0b882b3cc6fe2a9fbb9
title: NodeOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/nodeorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/nodeorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 83e9d1656c666696b9937de8d92e8d9cfb409db712982d8ed6dd8a5b3cb4f3b7
---
_menu_ Types

ENUM

# NodeOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum NodeOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [NodeSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/nodesortorder.doc.html "NodeSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")