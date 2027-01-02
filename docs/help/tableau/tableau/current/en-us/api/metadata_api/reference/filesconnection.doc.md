---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbd851630e9f5901b9e6d74f7cdfe85e7710a99a768ea2b21546df01295a296d
title: FilesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/filesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/filesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8e9bde89ffc41a7fd658b179151d3316f2caf0abd784124f97c661bd95678af9
---
_menu_ Types

OBJECT

# FilesConnection

Connection Type for File

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FilesConnection {  - # List of nodes - nodes: [[File](https://help.tableau.com/current/api/metadata_api/en-us/reference/file.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")