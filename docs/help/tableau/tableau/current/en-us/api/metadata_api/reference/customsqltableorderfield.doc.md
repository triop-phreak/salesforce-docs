---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6488eb388795e3ec910c3abe5ba14e08bbf32919932b6cb8192d7a3edfcb04b4
title: CustomSQLTableOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/customsqltableorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/customsqltableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: ee84f216c06e1efc3926ec7d28e4a8b9970ecc85db4e6327e6d5a818c7c81e19
---
_menu_ Types

ENUM

# CustomSQLTableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum CustomSQLTableOrderField {  - # Sort by columns count - COLUMNS_COUNT  - # Sort by downstreamDashboards count - DOWNSTREAM_DASHBOARDS_COUNT  - # Sort by downstreamDatasources count - DOWNSTREAM_DATASOURCES_COUNT  - # Sort by downstreamWorkbooks count - DOWNSTREAM_WORKBOOKS_COUNT  - # Sort by id - ID  - # Sort by isUnsupportedCustomSql - IS_UNSUPPORTED_CUSTOM_SQL  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [CustomSQLTableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/customsqltablesortorder.doc.html "CustomSQLTableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")