---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70820fb3967df9fcafb89b4c3d1de37360f7dc425cf7c4c30ce3978571344ff6
title: DataQualityWarningOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/dataqualitywarningorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dataqualitywarningorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2b385e90fa987bb3888f25079c938fc4ab28de6116f821c3113770c6dec7a364
---
_menu_ Types

ENUM

# DataQualityWarningOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DataQualityWarningOrderField {  - # Sort by category - CATEGORY  - # Sort by id - ID  - # Sort by isActive - IS_ACTIVE  - # Sort by isElevated - IS_ELEVATED  - # Sort by isSevere - IS_SEVERE  - # Sort by luid - LUID  - # Sort by value - VALUE  - # Sort by warningType - WARNING_TYPE - }   `

## [_link_](#require-by) Require by

- [DataQualityWarningSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dataqualitywarningsortorder.doc.html "DataQualityWarningSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")