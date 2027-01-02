---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 007bcf5f258d74fee5cdf7e92d1085de795ed48481f12b2bcf11723b46f8b5b3
title: WarnableOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/warnableorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/warnableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 65e36f393e6532cf46755e3dd98f0b5ae5847232f336c293a6ae0187b66f4981
---
_menu_ Types

ENUM

# WarnableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum WarnableOrderField {  - # Sort by hasActiveWarning - HAS_ACTIVE_WARNING  - # Sort by id - ID  - # Sort by luid - LUID - }   `

## [_link_](#require-by) Require by

- [WarnableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/warnablesortorder.doc.html "WarnableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")