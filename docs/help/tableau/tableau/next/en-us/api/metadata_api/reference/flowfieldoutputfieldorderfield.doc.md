---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 386d1d94734b2344f2b53c0b517f4afe2e211df6d3c6ad81d2111849884e43c8
title: FlowFieldOutputFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowfieldoutputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowfieldoutputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 976618716e966a90ea00b01019a2b111fd61e6b6ce7722276ef421721968215d
---
_menu_ Types

ENUM

# FlowFieldOutputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowFieldOutputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowFieldOutputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowfieldoutputfieldsortorder.doc.html "FlowFieldOutputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")