---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30f495dc244238009e90605bbc6c5f461ad45a5b2a8be7f4e14f5c8483db833a
title: HierarchyField_Required_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/hierarchyfield_required_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/hierarchyfield_required_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 581cc10e5fff83d2266fb3a98a4b8a86c7bdba0b209bce0a9028477ea1308224
---
_menu_ Types

INPUT\_OBJECT

# HierarchyField\_Required\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input HierarchyField_Required_Filter {  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

This element is not required by anyone