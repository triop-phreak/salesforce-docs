---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 494841ea0f83584a51aa902e16a75a1c5071a065ff7703602c3ee9018d8bfbe5
title: GenericLabelOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/genericlabelorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/genericlabelorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 903b1b84b6fd9e36011c5348e86aedff1de5d35219edebfb7563bfc3b7528247
---
_menu_ Types

ENUM

# GenericLabelOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum GenericLabelOrderField {  - # Sort by category - CATEGORY  - # Sort by id - ID  - # Sort by isActive - IS_ACTIVE  - # Sort by isElevated - IS_ELEVATED  - # Sort by luid - LUID  - # Sort by value - VALUE - }   `

## [_link_](#require-by) Require by

- [GenericLabelSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/genericlabelsortorder.doc.html "GenericLabelSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")