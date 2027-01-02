---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48cd2f084069d32e5928f8e21ade1379aacc7f7d2ce10b0b60b9a8bdc35ef855
title: AnalyticsFieldSortOrder
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/analyticsfieldsortorder.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/analyticsfieldsortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 681c92c98fb5d1a4822eaf692f3ec0dc85148fe6aa72f85ad8cad8a79f9a6168
---
_menu_ Types

INPUT\_OBJECT

# AnalyticsFieldSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input AnalyticsFieldSortOrder {  - # GraphQL field to sort on - field: [AnalyticsFieldOrderField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/analyticsfieldorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone