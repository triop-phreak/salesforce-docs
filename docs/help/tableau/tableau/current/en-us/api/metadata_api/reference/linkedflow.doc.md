---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e944e7cd9910462267b684c57436d91efe87162b7e59ca0b8fd0c3929aca349
title: LinkedFlow
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/linkedflow.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflow.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 09c9c624fb1aa1b751a185a04bc963a198bd8863d9757a9c7cfb3dbe582f9ca0
---
_menu_ Types

OBJECT

# LinkedFlow

Wrapper type including edge information

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type LinkedFlow {  - # Unique identifier of the object in this linked flow - assetId: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)!  - # Object in this linked flow - asset: [Flow](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html)!  - # The nodes following this node - toEdges: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)!]  - # The nodes preceding this node - fromEdges: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)!] - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [LinkedFlowsConnection_Connection Type for LinkedFlow_](https://help.tableau.com/current/api/metadata_api/en-us/reference/linkedflowsconnection.doc.html "LinkedFlowsConnection - Connection Type for LinkedFlow")