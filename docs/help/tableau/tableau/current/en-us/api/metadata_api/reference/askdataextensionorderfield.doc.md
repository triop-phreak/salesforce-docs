---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a47bb96dfa1ef00166172c53e093eb1924886aee2d8d75e381305d96dacd5ae7
title: AskDataExtensionOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/askdataextensionorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextensionorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: aff19eef93cd4573be129228216777a8499dec6ee723493b117f42d6f1e8b890
---
_menu_ Types

ENUM

# AskDataExtensionOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum AskDataExtensionOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [AskDataExtensionSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/askdataextensionsortorder.doc.html "AskDataExtensionSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")