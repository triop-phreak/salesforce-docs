---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5f7d130ab08d28395c9157402a7ba7e135e8f9b8561bc01a48bda0c3c876ca7
title: CertifiableOrderField
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/certifiableorderfield.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/certifiableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: ae53449c3377187a425522dae203c5112e767c58918ba2c2057385b04e5b1de1
---
_menu_ Types

ENUM

# CertifiableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum CertifiableOrderField {  - # Sort by id - ID  - # Sort by isCertified - IS_CERTIFIED  - # Sort by luid - LUID - }   `

## [_link_](#require-by) Require by

- [CertifiableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/certifiablesortorder.doc.html "CertifiableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")