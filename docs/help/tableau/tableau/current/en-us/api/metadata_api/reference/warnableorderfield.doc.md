---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0adf45d0e630eb41d7dd287d68f54e4e4f82b18e1781d257adf811f44aa9732
title: WarnableOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/warnableorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/warnableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: ad72ebd7878b09595979bbbe539322be040cffab216775deb09f82d0084b24e9
---
_menu_ Types

ENUM

# WarnableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum WarnableOrderField {  - # Sort by hasActiveWarning - HAS_ACTIVE_WARNING  - # Sort by id - ID  - # Sort by luid - LUID - }   `

## [_link_](#require-by) Require by

- [WarnableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/warnablesortorder.doc.html "WarnableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")