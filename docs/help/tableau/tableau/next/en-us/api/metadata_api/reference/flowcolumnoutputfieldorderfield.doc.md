---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ad55dd5d04b42378b2a944c5ce072fb09651f0fd9c83de9491eb1f669a340b8
title: FlowColumnOutputFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowcolumnoutputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumnoutputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 84b9c68f2eff74ebbd5668be05e5ed3d0659000f5e0863be9b0a8f05dab2e65d
---
_menu_ Types

ENUM

# FlowColumnOutputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowColumnOutputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowColumnOutputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumnoutputfieldsortorder.doc.html "FlowColumnOutputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")