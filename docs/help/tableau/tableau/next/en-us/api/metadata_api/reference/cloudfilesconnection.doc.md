---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 389976e83221350e3cdd5f9af642ff2151fcd8a00c77f004e7c5e4c295076160
title: CloudFilesConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/cloudfilesconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/cloudfilesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f24278c1b21a67867e7ec7296f50cb05da4b9b9cebf52719a1714720955f5dd4
---
_menu_ Types

OBJECT

# CloudFilesConnection

Connection Type for CloudFile

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type CloudFilesConnection {  - # List of nodes - nodes: [[CloudFile](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/cloudfile.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")