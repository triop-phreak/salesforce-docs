---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b07081b06d2edb0ec3e7199a3d73be7c66339f2b6c456f0801d34bc5961c1a2d
title: FlowOutputStepOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowoutputsteporderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputsteporderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 4ce5b487b4196b37616981ecf0c2c91b9d92a7b0420c1013a2fd3c0d6b0d5123
---
_menu_ Types

ENUM

# FlowOutputStepOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowOutputStepOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowOutputStepSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputstepsortorder.doc.html "FlowOutputStepSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")