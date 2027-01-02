---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 966f927ff1e39bf02cf62d68ad90ae1a069c05dc622f857819fa0d559b360f3e
title: FlowFieldInputFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowfieldinputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldinputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 7f9c97fe3bb2a70753abba56edfef5ead010358af1e4f387f613f925ccaa5d6a
---
_menu_ Types

ENUM

# FlowFieldInputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowFieldInputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowFieldInputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldinputfieldsortorder.doc.html "FlowFieldInputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")