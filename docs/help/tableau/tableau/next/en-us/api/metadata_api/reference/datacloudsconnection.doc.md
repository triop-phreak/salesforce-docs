---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 290f06b30b6cbf771cf69d6f176605e969c8080291060fba5d89fe2190092f81
title: DataCloudsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/datacloudsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datacloudsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 4d5c1a03bd2be953f44a6cfbc30ed50033b09f27fa7323bc7e96b807f90b70fa
---
_menu_ Types

OBJECT

# DataCloudsConnection

Connection Type for DataCloud

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type DataCloudsConnection {  - # List of nodes - nodes: [[DataCloud](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datacloud.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")