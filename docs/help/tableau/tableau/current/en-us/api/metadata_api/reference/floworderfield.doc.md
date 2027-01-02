---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e902047925c304579f64debae123416a7054fdbbc2d740c7d25dbfe8c455b215
title: FlowOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/floworderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/floworderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 569a7f8ad9264d49a42acbfea8e931124e5bd717ab56415f26bcc2595e186075
---
_menu_ Types

ENUM

# FlowOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowOrderField {  - # Sort by containerName - CONTAINER_NAME  - # Sort by containsUnsupportedCustomSql - CONTAINS_UNSUPPORTED_CUSTOM_SQL  - # Sort by hasActiveWarning - HAS_ACTIVE_WARNING  - # Sort by id - ID  - # Sort by luid - LUID  - # Sort by name - NAME  - # Sort by projectName - PROJECT_NAME  - # Sort by vizportalUrlId - VIZPORTAL_URL_ID - }   `

## [_link_](#require-by) Require by

- [FlowSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowsortorder.doc.html "FlowSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")