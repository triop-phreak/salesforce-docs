---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9444885fb69ea30cace650cb19a092fce162773bb6cad714f1077c5a72c8da6d
title: TaggablesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/taggablesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/taggablesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 158a2a5f428239639c99ba56c3d8d29c974bdbebbb31959e7c55da2a82e34c9b
---
_menu_ Types

OBJECT

# TaggablesConnection

Connection Type for Taggable

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type TaggablesConnection {  - # List of nodes - nodes: [[Taggable](https://help.tableau.com/current/api/metadata_api/en-us/reference/taggable.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Tag_A tag associated with content items_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tag.doc.html "Tag - A tag associated with content items")