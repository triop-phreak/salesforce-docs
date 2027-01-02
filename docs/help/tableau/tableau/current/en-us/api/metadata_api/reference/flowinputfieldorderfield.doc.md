---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 116f4190ff24ccd20a712d96198c75465163463ea1ff53f4f9c97279a3cf0d47
title: FlowInputFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowinputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 0fefb2307952da9e700f269724c2a82b055a87cbef09bf9046ba70ed0cd786d4
---
_menu_ Types

ENUM

# FlowInputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowInputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowInputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfieldsortorder.doc.html "FlowInputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")