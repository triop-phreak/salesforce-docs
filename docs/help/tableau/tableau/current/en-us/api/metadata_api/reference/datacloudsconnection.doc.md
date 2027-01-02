---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 016940c241f5f1f9fa1126d24aa7cc4d596c58c8e132e65125cb8858b8942c93
title: DataCloudsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/datacloudsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/datacloudsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 82d8fcf338ac3c3d6e2016f7ac41f3786bc0571d110c40381e2f5a43d648eae9
---
_menu_ Types

OBJECT

# DataCloudsConnection

Connection Type for DataCloud

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type DataCloudsConnection {  - # List of nodes - nodes: [[DataCloud](https://help.tableau.com/current/api/metadata_api/en-us/reference/datacloud.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")