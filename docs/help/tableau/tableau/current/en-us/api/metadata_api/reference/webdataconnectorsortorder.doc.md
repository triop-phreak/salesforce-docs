---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09c332ab6aec878829e09c7fe633c69892a8d8696887d8b59bd1727c3ac0ff58
title: WebDataConnectorSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/webdataconnectorsortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnectorsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c9a9001f1b114eda12a3911acaf3a8afa939ddf04d98b344513a738eab5810b8
---
_menu_ Types

INPUT\_OBJECT

# WebDataConnectorSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input WebDataConnectorSortOrder {  - # GraphQL field to sort on - field: [WebDataConnectorOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnectororderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")