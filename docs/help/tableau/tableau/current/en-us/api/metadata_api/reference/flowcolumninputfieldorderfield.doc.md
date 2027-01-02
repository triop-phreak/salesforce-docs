---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45523dccb915d5cef2f2d3ad23e78d59a6476a39a0f980bb64cb1e38eaf36776
title: FlowColumnInputFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowcolumninputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 4f166c99a619c645b99e5d18137961235abd1b08851b64f506fa28f6c3e12dda
---
_menu_ Types

ENUM

# FlowColumnInputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowColumnInputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowColumnInputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumninputfieldsortorder.doc.html "FlowColumnInputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")