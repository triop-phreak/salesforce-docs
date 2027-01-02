---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c0a61ce811f2e34e144b15d8e2c3c394a3508790b9612bec5658d548254d4a3
title: TableauSiteSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tableausitesortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausitesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 18916bca9d64558e53ca403e8d1af97dfbebe65d70b4eb7c4a53cf352161b3d0
---
_menu_ Types

INPUT\_OBJECT

# TableauSiteSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input TableauSiteSortOrder {  - # GraphQL field to sort on - field: [TableauSiteOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableausiteorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")