---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb8c4c2dcca8559ea14534789cfd434f0c6e0d228cc339d1d34e487a2919b59b
title: GenericLabelOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/genericlabelorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabelorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: bc16fbd4424768195ec858ca3026c0757ba1f5b72edd20896cc0b7b4b81a1d53
---
_menu_ Types

ENUM

# GenericLabelOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum GenericLabelOrderField {  - # Sort by category - CATEGORY  - # Sort by id - ID  - # Sort by isActive - IS_ACTIVE  - # Sort by isElevated - IS_ELEVATED  - # Sort by luid - LUID  - # Sort by value - VALUE - }   `

## [_link_](#require-by) Require by

- [GenericLabelSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabelsortorder.doc.html "GenericLabelSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")