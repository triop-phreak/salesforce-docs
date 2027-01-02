---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f01858e6e33a69062586f664cf6180769058fbe583f552a3a1e8b52cdc5a237
title: DatasourceFilterOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/datasourcefilterorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcefilterorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f8a7878808db8e6f12a606cb90e84e8759edb3a9ce7c3f496dd0410fe832577a
---
_menu_ Types

ENUM

# DatasourceFilterOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DatasourceFilterOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [DatasourceFilterSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/datasourcefiltersortorder.doc.html "DatasourceFilterSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")