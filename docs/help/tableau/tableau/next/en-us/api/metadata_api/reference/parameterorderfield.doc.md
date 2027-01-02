---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00cebe10d8d456e019c340d9fa2e3d7463347dc5ca78c58001eea4da9a147d54
title: ParameterOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/parameterorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/parameterorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 839b83a6b13ecc9a320481f038430a60f317a0451096f797aadfa2365769de00
---
_menu_ Types

ENUM

# ParameterOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum ParameterOrderField {  - # Sort by id - ID  - # Sort by name - NAME  - # Sort by parentName - PARENT_NAME - }   `

## [_link_](#require-by) Require by

- [ParameterSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/parametersortorder.doc.html "ParameterSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")