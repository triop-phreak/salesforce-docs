---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 958608a6192be9fe3e273f7a2c0a7e6e7ba0f421a8ad5f0f173a63e2d4af2b28
title: DatasourceFilterOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/datasourcefilterorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasourcefilterorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3ce29cbc3b29a2fc62dc799dfec9286ed29086e6f0edc07a73f4fe66e898cd6d
---
_menu_ Types

ENUM

# DatasourceFilterOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DatasourceFilterOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [DatasourceFilterSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datasourcefiltersortorder.doc.html "DatasourceFilterSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")