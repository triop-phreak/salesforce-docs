---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c74de3c46bcad54ef8dcc1d1bbfe90fa96385ba68ee05e73e784f68701deaed
title: DataQualityCertificationOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/dataqualitycertificationorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dataqualitycertificationorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 3c13c771c752cfd2e3fbb8eae96134469afa6655238027cabc7f7b128c8453f5
---
_menu_ Types

ENUM

# DataQualityCertificationOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DataQualityCertificationOrderField {  - # Sort by category - CATEGORY  - # Sort by id - ID  - # Sort by isActive - IS_ACTIVE  - # Sort by isElevated - IS_ELEVATED  - # Sort by luid - LUID  - # Sort by value - VALUE - }   `

## [_link_](#require-by) Require by

- [DataQualityCertificationSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dataqualitycertificationsortorder.doc.html "DataQualityCertificationSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")