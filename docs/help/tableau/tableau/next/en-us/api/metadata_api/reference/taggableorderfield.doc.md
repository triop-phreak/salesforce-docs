---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e998bbe8941835c895c00394fe343b6953fc02e18554e79019b37f9354881afe
title: TaggableOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/taggableorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/taggableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f6b728855e28f9f212ea17ac6b0a58f46380d93f5ea36a2dbe04da2380bd16dc
---
_menu_ Types

ENUM

# TaggableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum TaggableOrderField {  - # Sort by id - ID  - # Sort by luid - LUID - }   `

## [_link_](#require-by) Require by

- [TaggableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/taggablesortorder.doc.html "TaggableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")