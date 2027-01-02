---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 260ff5cc63e4c46553da11ec4c5bb84840d2592d04ded505fcb6187710464132
title: CertifiableOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/certifiableorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiableorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c6fb27dec8683ff51523f2c9b29ca4704bcaf9fc84fc1e39f081891364af82b1
---
_menu_ Types

ENUM

# CertifiableOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum CertifiableOrderField {  - # Sort by id - ID  - # Sort by isCertified - IS_CERTIFIED  - # Sort by luid - LUID - }   `

## [_link_](#require-by) Require by

- [CertifiableSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/certifiablesortorder.doc.html "CertifiableSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")