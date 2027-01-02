---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2513448d599923a5b821c4e7eb37d9cf0551281679281aa913e5aff946c5c4e1
title: TableAdditionalDetailsSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/tableadditionaldetailssortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetailssortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 84108d26e969559d1df543746b307d14fa857ebdbc1c98d9fead6d8433711380
---
_menu_ Types

INPUT\_OBJECT

# TableAdditionalDetailsSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input TableAdditionalDetailsSortOrder {  - # GraphQL field to sort on - field: [TableAdditionalDetailsOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/tableadditionaldetailsorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")