---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b978d5fcded2e36c5ee1cd636e0f47599304cd88ffb5401d2abe2e1595ad4002
title: DashboardOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/dashboardorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dashboardorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: ff87339591d68f8f9e918725d9e536168bfe45ed1b57525919bd1340832029df
---
_menu_ Types

ENUM

# DashboardOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DashboardOrderField {  - # Sort by documentViewId - DOCUMENT_VIEW_ID  - # Sort by id - ID  - # Sort by luid - LUID  - # Sort by name - NAME  - # Sort by path - PATH - }   `

## [_link_](#require-by) Require by

- [DashboardSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dashboardsortorder.doc.html "DashboardSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")