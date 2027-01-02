---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37aa2dcfd252186586ffd747c75ff62d578575ccbf8ec7a2ebeb000e046eab84
title: FlowInputFieldsConnection
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/flowinputfieldsconnection.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowinputfieldsconnection.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a55aac07a19ce77aff0f2759d1afc87a7526db5e15119bd570ed16ba2b0d5bde
---
_menu_ Types

OBJECT

# FlowInputFieldsConnection

Connection Type for FlowInputField

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowInputFieldsConnection {  - # List of nodes - nodes: [[FlowInputField](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowinputfield.doc.html)!]!  - # Information for pagination - pageInfo: [PageInfo](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/pageinfo.doc.html)!  - # Total number of objects in connection - totalCount: [Int](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/int.doc.html)! - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [FlowColumnOutputField_Column output field implementation_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowcolumnoutputfield.doc.html "FlowColumnOutputField - Column output field implementation")

- [FlowFieldOutputField_Field output field implementation_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowfieldoutputfield.doc.html "FlowFieldOutputField - Field output field implementation")

- [FlowOutputField_A wrapper for an output field contained in a published flow._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/flowoutputfield.doc.html "FlowOutputField - A wrapper for an output field contained in a published flow.")