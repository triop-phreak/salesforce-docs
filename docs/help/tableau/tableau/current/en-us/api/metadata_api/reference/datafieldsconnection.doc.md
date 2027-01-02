---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 037482fdea13e34ee64bcece4d9b699fd1d952795dae4fb0c7534577ee08b6f8
title: DataFieldsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/datafieldsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/datafieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c590a45bca4b1f69b5cb82d89c20cf26df30aa66391a7072e47693ee1f1b5627
---
_menu_ Types

OBJECT

# DataFieldsConnection

Connection Type for DataField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type DataFieldsConnection {  - # List of nodes - nodes: [[DataField](https://help.tableau.com/current/api/metadata_api/en-us/reference/datafield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

This element is not required by anyone