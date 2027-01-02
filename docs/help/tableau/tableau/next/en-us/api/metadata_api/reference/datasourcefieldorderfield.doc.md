---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f500d06526db854fada80158fd7415ef994bcaa3228fcda5d6f9b0e2f0fc5be
title: DatasourceFieldOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/datasourcefieldorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasourcefieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: daafa38557530074ae9d0a12fbe56adc5b482b4b8efcef06343d04db7f218ecc
---
_menu_ Types

ENUM

# DatasourceFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DatasourceFieldOrderField {  - # Sort by downstreamSheets count - DOWNSTREAM_SHEETS_COUNT  - # Sort by id - ID  - # Sort by isHidden - IS_HIDDEN  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [DatasourceFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasourcefieldsortorder.doc.html "DatasourceFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")