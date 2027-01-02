---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 499c67039b75c6556a92eb66645355d5bde07bc1e186f9883f728af8844a5792
title: VirtualConnectionTableOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/virtualconnectiontableorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnectiontableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 28e3ddf09b6a7a06179fe3da6735e24d89e9aa99aef8a7b4bded001c1803c7c4
---
_menu_ Types

ENUM

# VirtualConnectionTableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum VirtualConnectionTableOrderField {  - # Sort by columns count - COLUMNS_COUNT  - # Sort by downstreamDashboards count - DOWNSTREAM_DASHBOARDS_COUNT  - # Sort by downstreamDatasources count - DOWNSTREAM_DATASOURCES_COUNT  - # Sort by downstreamWorkbooks count - DOWNSTREAM_WORKBOOKS_COUNT  - # Sort by owner count - OWNER_COUNT  - # Sort by containsUnsupportedCustomSql - CONTAINS_UNSUPPORTED_CUSTOM_SQL  - # Sort by extractLastRefreshType - EXTRACT_LAST_REFRESH_TYPE  - # Sort by extractLastRefreshedAt - EXTRACT_LAST_REFRESHED_AT  - # Sort by hasActiveWarning - HAS_ACTIVE_WARNING  - # Sort by id - ID  - # Sort by isCertified - IS_CERTIFIED  - # Sort by isExtracted - IS_EXTRACTED  - # Sort by luid - LUID  - # Sort by name - NAME  - # Sort by vizportalUrlId - VIZPORTAL_URL_ID - }   `

## [_link_](#require-by) Require by

- [VirtualConnectionTableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/virtualconnectiontablesortorder.doc.html "VirtualConnectionTableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")