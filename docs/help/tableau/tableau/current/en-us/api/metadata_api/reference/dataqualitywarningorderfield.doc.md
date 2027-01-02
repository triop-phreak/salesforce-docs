---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d03fdb2a3e8d5241b2ff81ecbac684ad41cd210d26a98ffdfb0949476f595d9
title: DataQualityWarningOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/dataqualitywarningorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitywarningorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2ebb5a37f90673933f3018199198dc944019a4696ddf0cff929cb54746a594f5
---
_menu_ Types

ENUM

# DataQualityWarningOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum DataQualityWarningOrderField {  - # Sort by category - CATEGORY  - # Sort by id - ID  - # Sort by isActive - IS_ACTIVE  - # Sort by isElevated - IS_ELEVATED  - # Sort by isSevere - IS_SEVERE  - # Sort by luid - LUID  - # Sort by value - VALUE  - # Sort by warningType - WARNING_TYPE - }   `

## [_link_](#require-by) Require by

- [DataQualityWarningSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/dataqualitywarningsortorder.doc.html "DataQualityWarningSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")