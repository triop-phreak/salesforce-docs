---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5c191faf57125245da00dfba27fc67bd8f2cf099fd51d46b5e470324daf4710
title: FlowOutputFieldOrderField
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowoutputfieldorderfield.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfieldorderfield.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a66c1e039e51abdaa8f6ef57ac67a431f72e1739c25aa02e171fbd00834cb0d4
---
_menu_ Types

ENUM

# FlowOutputFieldOrderField

Enum for fields that can be used for sorting

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FlowOutputFieldOrderField {  - # Sort by id - ID  - # Sort by name - NAME - }   `

## [_link_](#require-by) Require by

- [FlowOutputFieldSortOrder_Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfieldsortorder.doc.html "FlowOutputFieldSortOrder - Sort by given fields. The sort orders defined first in the list will take priority. If there are no given sort orders or a tie on the final sorted field then the resulting set will be sorted by ID in ascending order.")