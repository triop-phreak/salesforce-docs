---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e108a0845be1259354970f05b495885810be9a14ef650af12b6991e76642dfb
title: FlowColumnOutputFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowcolumnoutputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: e4eff8f39d69b5d61dd76426ac1d3812bf310eee0963deb4d33123da8f512459
---
_menu_ Types

ENUM

# FlowColumnOutputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowColumnOutputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowColumnOutputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfieldsortorder.doc.html "FlowColumnOutputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")