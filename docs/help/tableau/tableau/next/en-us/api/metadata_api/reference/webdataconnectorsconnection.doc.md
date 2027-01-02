---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58b5df1f14f1d549ada7a50353ec6037ef5d5c7f5bed0914417df46b37468ad8
title: WebDataConnectorsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/webdataconnectorsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/webdataconnectorsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 23913eab8ab0ac630be38c74d18a22b50aed229e1f048108190dc19287b4bc81
---
_menu_ Types

OBJECT

# WebDataConnectorsConnection

Connection Type for WebDataConnector

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type WebDataConnectorsConnection {  - # List of nodes - nodes: [[WebDataConnector](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/webdataconnector.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")