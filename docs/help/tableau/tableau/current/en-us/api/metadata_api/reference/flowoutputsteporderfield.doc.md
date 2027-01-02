---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 982817fc5f8833138779ca655a3ce4f241847b92d208d42429ef4e5b4e079034
title: FlowOutputStepOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowoutputsteporderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputsteporderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a9544982825cbac3918c7de37b3d0199cdb28b83802fe9da2c64325b6c9c4931
---
_menu_ Types

ENUM

# FlowOutputStepOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowOutputStepOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowOutputStepSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstepsortorder.doc.html "FlowOutputStepSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")