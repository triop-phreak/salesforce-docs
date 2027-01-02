---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2c2c399ebcc3099258af2e9aa706f6d90f53dc04ce10596da267dedc7615a25
title: GenericLabelsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/genericlabelsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabelsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9e3874697f6909c9eb3121d164261cb59f9b1299da5427d8bef32197367f89a0
---
_menu_ Types

OBJECT

# GenericLabelsConnection

Connection Type for GenericLabel

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type GenericLabelsConnection {  - # List of nodes - nodes: [[GenericLabel](https://help.tableau.com/current/api/metadata_api/en-us/reference/genericlabel.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")