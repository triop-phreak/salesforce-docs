---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7235c0eeea213ff5a179e8d58f6496f2bc577d7c4bb793d2f31bd120c1f338d
title: FilesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/filesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/filesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 547cf0cf54f85b81a4e66af9350c7f7534bb4c2aaa76802e19d8e1848f2fb78f
---
_menu_ Types

OBJECT

# FilesConnection

Connection Type for File

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FilesConnection {  - # List of nodes - nodes: [[File](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/file.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")