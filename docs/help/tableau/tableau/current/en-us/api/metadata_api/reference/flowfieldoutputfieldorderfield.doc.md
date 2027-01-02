---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83b9d475f90feb4d3347675b35374e59c28255fe5d180794c415dc14fd77df97
title: FlowFieldOutputFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowfieldoutputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9ded7431591fa81b9401d8ec5905fb79473779dd5a18b3ecae103a6807f796a3
---
_menu_ Types

ENUM

# FlowFieldOutputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowFieldOutputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowFieldOutputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfieldsortorder.doc.html "FlowFieldOutputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")