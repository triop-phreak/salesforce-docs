---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 315023531392c2877cbed823c11f599f51cbf8d3d12ee58b2f4fc80fbf9e0941
title: FlowOutputFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowoutputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 27dc8be3d71dc1b888a917582aae0c8beb79e16f297efda6f4de5d0b0d2260e0
---
_menu_ Types

ENUM

# FlowOutputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowOutputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowOutputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputfieldsortorder.doc.html "FlowOutputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")