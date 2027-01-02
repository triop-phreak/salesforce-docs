---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa29bcb82ded0f1c9bbc53aabe9c45f5e6fb479e50b9acf3c0434b699e663669
title: ColumnOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/columnorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/columnorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 71b49f46cec69bc471573156f5098f61e4c22aba88584f94006800b12599f085
---
_menu_ Types

ENUM

# ColumnOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum ColumnOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by displayName - DISPLAY_NAME  - # Sort by hasActiveWarning - HAS_ACTIVE_WARNING  - # Sort by id - ID  - # Sort by luid - LUID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [ColumnSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnsortorder.doc.html "ColumnSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")