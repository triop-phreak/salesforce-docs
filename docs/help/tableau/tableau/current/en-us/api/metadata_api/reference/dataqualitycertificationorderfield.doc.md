---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5d19ea6c5042ac157d8ae60c5069a59463e579bf5ebeacf4858e8938e2dcd92
title: DataQualityCertificationOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/dataqualitycertificationorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitycertificationorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 5d3a58455dba99b2f33a9ede2cc112445651fa7aa91659e48ab02ed6da79ca33
---
_menu_ Types

ENUM

# DataQualityCertificationOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DataQualityCertificationOrderField {  - # Sort by category - CATEGORY  - # Sort by id - ID  - # Sort by isActive - IS_ACTIVE  - # Sort by isElevated - IS_ELEVATED  - # Sort by luid - LUID  - # Sort by value - VALUE - }   `

## [_link_](#require-by) Require by

- [DataQualityCertificationSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitycertificationsortorder.doc.html "DataQualityCertificationSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")