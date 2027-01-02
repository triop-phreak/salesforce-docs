---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 108a3e9aca48123b7e86c3c905ec7ebde01c5a4d468d6dc7a891690505a0f512
title: CertifiableSortOrder
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/certifiablesortorder.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiablesortorder.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a56ddadd3589f1ff82d83dd5215e5e7601cd2ab9fdf63cbaebda027b9b9164db
---
_menu_ Types

INPUT\_OBJECT

# CertifiableSortOrder

Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input CertifiableSortOrder {  - # GraphQL field to sort on - field: [CertifiableOrderField](https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiableorderfield.doc.html)!  - # Order direction to sort output - direction: [OrderDirection](https://help.tableau.com/current/api/metadata_api/en-us/reference/orderdirection.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone