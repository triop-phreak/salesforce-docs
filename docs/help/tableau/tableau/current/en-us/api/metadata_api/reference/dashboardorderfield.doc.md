---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c214aa04efcdf75ceb3285cf390d0745a15a7b5e32d188600fb8ed1d579702e
title: DashboardOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/dashboardorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboardorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6544bb3fc8a94fea967e40c5dcb085411a3c4d41d7f20702756242fce15b50f9
---
_menu_ Types

ENUM

# DashboardOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DashboardOrderField {  - # Sort by documentViewId - DOCUMENT_VIEW_ID  - # Sort by id - ID  - # Sort by luid - LUID  - # Sort by name - NAME  - # Sort by path - PATH - }   `

## [_link_](#require-by) Require by

- [DashboardSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dashboardsortorder.doc.html "DashboardSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")