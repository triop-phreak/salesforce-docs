---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e649f5c534e925e0fecd57c87c05bf55bdb1772fca2a218fa396b56525f97a9a
title: NodeSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/nodesortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/nodesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 356358bc33650ba7bbf369d84f1ec9a216ab67980f387a6cd49bbc89093482cf
---
_menu_ Types

INPUT\_OBJECT

# NodeSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input NodeSortOrder {  - # GraphQL field to sort on - field: [NodeOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/nodeorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone