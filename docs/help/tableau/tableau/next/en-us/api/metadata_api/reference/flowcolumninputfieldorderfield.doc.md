---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b16eb0b2761d694002bc0870fa7d59e12af62b2f6051bdd4057915e629265bb
title: FlowColumnInputFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowcolumninputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumninputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 59eddb67d042bca298537b4d0e9ec24a5a7d164f395dd22e0e4cd51a44448770
---
_menu_ Types

ENUM

# FlowColumnInputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowColumnInputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowColumnInputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumninputfieldsortorder.doc.html "FlowColumnInputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")