---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b152d6464c2d5c59cf8eb0ca5a118bb93334a80fd2f9a1d2fd425b0a80e5f941
title: FlowColumnOutputFieldSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowcolumnoutputfieldsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumnoutputfieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 09aa04c79cd9cec7953dc0d1c14f4f5d4d3e908f0722093b3bb0a06c12bf8272
---
_menu_ Types

INPUT\_OBJECT

# FlowColumnOutputFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FlowColumnOutputFieldSortOrder {  - # GraphQL field to sort on - field: [FlowColumnOutputFieldOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumnoutputfieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Column_GraphQL type for a table column_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/column.doc.html "Column - GraphQL type for a table column")

- [Metric_Metrics are time series data constructed from fields contained in views. \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/metric.doc.html "Metric - Metrics are time series data constructed from fields contained in views.  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")