---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16c6d9cd8a484b9114c91b317aa1d5dafdcbf4a678da4b85e0b1f306e284948f
title: LinkedFlowOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/linkedfloworderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/linkedfloworderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2da985ff69784c18fc3f49aed62f9094e20ea46906b652e037ae3622844b79e7
---
_menu_ Types

ENUM

# LinkedFlowOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum LinkedFlowOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [LinkedFlowSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/linkedflowsortorder.doc.html "LinkedFlowSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")