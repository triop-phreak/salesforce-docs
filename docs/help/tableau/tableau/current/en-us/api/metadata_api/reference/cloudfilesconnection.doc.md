---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 613d0749a44e4fb92bb37ef379c66c3944846bee4922bde2b253d7e6bad1a43b
title: CloudFilesConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/cloudfilesconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/cloudfilesconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 365007e43c3dfefb82d2be60557fa4befc4f4f85cca72a8162d412f09e3ef629
---
_menu_ Types

OBJECT

# CloudFilesConnection

Connection Type for CloudFile

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type CloudFilesConnection {  - # List of nodes - nodes: [[CloudFile](https://help.tableau.com/current/api/metadata_api/en-us/reference/cloudfile.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")