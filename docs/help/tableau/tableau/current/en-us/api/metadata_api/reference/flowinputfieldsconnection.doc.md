---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2db4421aebd9208536e48a5e4105b3ce14420d976bdee07e1fd6b36aca7d16b2
title: FlowInputFieldsConnection
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowinputfieldsconnection.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 1ad0e341879a3a7e0b0ab440b47a0de9b5167ee7066f969bbcdaab33880d5ef8
---
_menu_ Types

OBJECT

# FlowInputFieldsConnection

Connection Type for FlowInputField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowInputFieldsConnection {  - # List of nodes - nodes: [[FlowInputField](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/current/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [FlowColumnOutputField_Column output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfield.doc.html "FlowColumnOutputField - Column output field implementation")

- [FlowFieldOutputField_Field output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfield.doc.html "FlowFieldOutputField - Field output field implementation")

- [FlowOutputField_A wrapper for an output field contained in a published flow._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfield.doc.html "FlowOutputField - A wrapper for an output field contained in a published flow.")