---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f501bf6a6e153631c50891f78b9837217ce2ca1d3259efad066fc0e5e7b578b
title: WebDataConnectorsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/webdataconnectorsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnectorsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 470c4245147cf2dd44e3672cd116447966743970c60161d613cc00b4bf5454e8
---
_menu_ Types

OBJECT

# WebDataConnectorsConnection

Connection Type for WebDataConnector

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type WebDataConnectorsConnection {  - # List of nodes - nodes: [[WebDataConnector](https://help.tableau.com/current/api/metadata_api/en-us/reference/webdataconnector.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")