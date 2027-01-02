---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28738e77baa8f24591b53aebbe11548b443d97c3cdaa89f6646e7a7fefe68a15
title: GenericLabelsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/genericlabelsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/genericlabelsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a4ba34c4d8c6b43ed6c556626f8a5d23030caf43e108dbf214dcf6f07d10fbf9
---
_menu_ Types

OBJECT

# GenericLabelsConnection

Connection Type for GenericLabel

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type GenericLabelsConnection {  - # List of nodes - nodes: [[GenericLabel](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/genericlabel.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")