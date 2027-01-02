---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89568ee61956e71fb94449ea24eaca314f63849e60bbce6e847c33ae3fe4aa91
title: ParameterOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/parameterorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/parameterorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 51894b504c908e6cee42e06f457dd62a4e9036b1490064f4ab9b82c6cf08054c
---
_menu_ Types

ENUM

# ParameterOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum ParameterOrderField {  - # Sort by id - ID  - # Sort by name - NAME  - # Sort by parentName - PARENT_NAME - }   `

## [_link_](#require-by) Require by

- [ParameterSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/parametersortorder.doc.html "ParameterSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")