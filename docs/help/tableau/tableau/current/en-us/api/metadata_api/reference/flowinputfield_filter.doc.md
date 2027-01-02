---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecef993da8e36d51388e4d08708467bf644dfa44ae5cbc41833b855187756fd8
title: FlowInputField_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowinputfield_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowinputfield_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: e6c91a370ce0b32455bb00a817d26e43fc2047e0018153f9b3fab4c3455ed986
---
_menu_ Types

INPUT\_OBJECT

# FlowInputField\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input FlowInputField_Filter {  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [FlowColumnOutputField_Column output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfield.doc.html "FlowColumnOutputField - Column output field implementation")

- [FlowFieldOutputField_Field output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfield.doc.html "FlowFieldOutputField - Field output field implementation")

- [FlowOutputField_A wrapper for an output field contained in a published flow._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfield.doc.html "FlowOutputField - A wrapper for an output field contained in a published flow.")