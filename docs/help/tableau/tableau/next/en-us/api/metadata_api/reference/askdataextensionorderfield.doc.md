---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f53c8a44d93bcdd9100b7bfd05ff00b84d56faf2ce5a4c41435cf4c81b7514b8
title: AskDataExtensionOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/askdataextensionorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/askdataextensionorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9188b0a738c386fc9cdbcd98f55ee6eb954a4deaae3288659e8c75590a9ba3b7
---
_menu_ Types

ENUM

# AskDataExtensionOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum AskDataExtensionOrderField {  - # Sort by id - ID - }   `

## [_link_](#require-by) Require by

- [AskDataExtensionSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/askdataextensionsortorder.doc.html "AskDataExtensionSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")