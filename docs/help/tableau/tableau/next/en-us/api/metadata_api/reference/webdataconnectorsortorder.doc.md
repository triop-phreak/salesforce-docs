---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e8b99ee8751933afd599020e5050be073aab32f693aa6e3dee986f80aa357b6
title: WebDataConnectorSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/webdataconnectorsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/webdataconnectorsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2238a06907835aec54919f21a66c6ae7ffd7f77fd6016a0c9a293778d12ca707
---
_menu_ Types

INPUT\_OBJECT

# WebDataConnectorSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input WebDataConnectorSortOrder {  - # GraphQL field to sort on - field: [WebDataConnectorOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/webdataconnectororderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")