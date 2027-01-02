---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d5cd5a2ddc2ccc0eb547caec29aff7a42703c5066cdef39c69f3c061d0bc13e
title: FlowFieldInputFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowfieldinputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowfieldinputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 588be6a0839c9fd6f0da8c39635e38708486d596bdf9c87354ef760e7b82c357
---
_menu_ Types

ENUM

# FlowFieldInputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowFieldInputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowFieldInputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowfieldinputfieldsortorder.doc.html "FlowFieldInputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")