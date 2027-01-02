---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad4c41e52756b4570fa216402732454652d78b2dbbccd9b817a4c6abb27d391f
title: LinkedFlow
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/linkedflow.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/linkedflow.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 04a3c55fa93f78cdc88decb74d5b9d497e8de6177b090b63212a1331f2fb12f9
---
_menu_ Types

OBJECT

# LinkedFlow

Wrapper type including edge information

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type LinkedFlow {  - # Unique identifier of the object in this linked flow - assetId: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!  - # Object in this linked flow - asset: [Flow](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flow.doc.html)!  - # The nodes following this node - toEdges: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!]  - # The nodes preceding this node - fromEdges: [[String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!] - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [LinkedFlowsConnection_Connection Type for LinkedFlow_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/linkedflowsconnection.doc.html "LinkedFlowsConnection - Connection Type for LinkedFlow")