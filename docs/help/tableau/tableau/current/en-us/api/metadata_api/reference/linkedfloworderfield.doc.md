---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 475d14bfb98c76e7f4596ecaec7a627a849ed066ccf2fb6ed27539f6eddd0658
title: LinkedFlowOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/linkedfloworderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedfloworderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 4bf93916306a8b2e4a66096647be62471e00a398d87c34c8144e88244f953958
---
_menu_ Types

ENUM

# LinkedFlowOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum LinkedFlowOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [LinkedFlowSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflowsortorder.doc.html "LinkedFlowSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")