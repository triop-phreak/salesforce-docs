---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6eabb5cbda6bb1cc69d3e59d4be4a55180f0fce813e7accee09f6e5d51d4f96
title: LabelOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/labelorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/labelorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 61b9fceb5faefc497ee84a09be2edabaeed2251422533736682048bd52736eb5
---
_menu_ Types

ENUM

# LabelOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum LabelOrderField {  - # Sort by category - CATEGORY  - # Sort by id - ID  - # Sort by isActive - IS_ACTIVE  - # Sort by isElevated - IS_ELEVATED  - # Sort by luid - LUID  - # Sort by value - VALUE - }   `

## [_link_](#require-by) Require by

- [LabelSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/labelsortorder.doc.html "LabelSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")