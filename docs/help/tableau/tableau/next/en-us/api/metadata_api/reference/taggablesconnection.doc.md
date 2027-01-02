---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1d6c6297f9cee3dbe1121482f03b42fae2b3f7a3ecb100955c863e1b0959c85
title: TaggablesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/taggablesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/taggablesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 223391f189a4b106540eb91b1530cb2d061654e8e063bd8280b2d4c501c0ecd1
---
_menu_ Types

OBJECT

# TaggablesConnection

Connection Type for Taggable

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type TaggablesConnection {  - # List of nodes - nodes: [[Taggable](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/taggable.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Tag_A tag associated with content items_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tag.doc.html "Tag - A tag associated with content items")