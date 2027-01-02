---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1703e4d53e263edbe0abc93d0446d1e134e3ebae2c6d6ffca470618bf6e323f5
title: DatasourceSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/datasourcesortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasourcesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 80e008e3f0d3628b8d99ff63b0dd6609ebf7520baae76f13aff99f6697edc0e1
---
_menu_ Types

INPUT\_OBJECT

# DatasourceSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input DatasourceSortOrder {  - # GraphQL field to sort on - field: [DatasourceOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasourceorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Sheet_A sheet contained in a published workbook._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/sheet.doc.html "Sheet - A sheet contained in a published workbook.")