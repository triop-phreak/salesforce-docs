---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed1dd7ef7faa88d12da184b84840a2a85734ae5f88ea68c75b94b72420ae25ac
title: TaggableOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/taggableorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/taggableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 381cb19bb614bb83b96eb22762b73e6986082678c566edbb7fa5514181f0ade2
---
_menu_ Types

ENUM

# TaggableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum TaggableOrderField {  - # Sort by id - ID  - # Sort by luid - LUID - }   `

## [_link_](#require-by) Require by

- [TaggableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/taggablesortorder.doc.html "TaggableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")