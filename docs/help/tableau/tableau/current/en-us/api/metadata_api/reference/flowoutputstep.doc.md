---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20f411ef1c2807f4ec83638333022dea19b8c30c03ed6889048003563745853c
title: FlowOutputStep
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/flowoutputstep.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstep.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: a1c4f33cd281326c3dd48cbbb84c2f175d28d083dcb07011ea837d1029552de5
---
_menu_ Types

OBJECT

# FlowOutputStep

A flow output step

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type FlowOutputStep {  - # Unique identifier used by the metadata API - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)!  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Identifier internal to flow - stepId: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Fields output by this step - # - # Arguments - # **filter**: Filter by GraphQL field and given value - # **orderBy**: Sort by given fields. The sort orders defined first in - # the list will take priority. If there are no given sort orders or a tie on the - # final sorted field then the resulting set will be sorted by ID in ascending - # order. - # **permissionMode**: Results filtering mode. - outputFields( - filter: [FlowOutputField_Filter](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfield_filter.doc.html), - orderBy: [FlowOutputFieldSortOrder](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfieldsortorder.doc.html), - permissionMode: [PermissionMode](https://help.tableau.com/current/api/metadata_api/en-us/reference/permissionmode.doc.html) - ): [[FlowOutputField](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfield.doc.html)!]!  - # Fields output by this step - # - # Arguments - # **after**: The cursor to receive the next page of objects. If no - # cursor is supplied it will start at the beginning of the list. Offset can not be - # set at the same time. This is the preferred API to use if possible as it is - # faster. - # **first**: Maximum number of objects to be returned in a page. The - # default is 100 - # **offset**: The number of entries to offset the start of the page - # by. If no offset is supplied it will start at the beginning of the list. After - # can not be set at the same time. - # **filter**: Filter by GraphQL field and given value - # **orderBy**: Sort by given fields. The sort orders defined first in - # the list will take priority. If there are no given sort orders or a tie on the - # final sorted field then the resulting set will be sorted by ID in ascending - # order. - # **permissionMode**: Results filtering mode. - outputFieldsConnection( - after: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html), - first: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html), - offset: [Int](https://help.tableau.com/current/api/metadata_api/en-us/reference/int.doc.html), - filter: [FlowOutputField_Filter](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfield_filter.doc.html), - orderBy: [FlowOutputFieldSortOrder](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfieldsortorder.doc.html), - permissionMode: [PermissionMode](https://help.tableau.com/current/api/metadata_api/en-us/reference/permissionmode.doc.html) - ): [FlowOutputFieldsConnection](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfieldsconnection.doc.html)  - # The flow that contains this output step - flow: [Flow](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html) - }   `

## [_link_](#require-by) Require by

- [Flow_Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flow.doc.html "Flow - Flows are used to prepare data, which can include aggregation, cleaning, preprocessing, etc.")

- [FlowColumnOutputField_Column output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowcolumnoutputfield.doc.html "FlowColumnOutputField - Column output field implementation")

- [FlowFieldOutputField_Field output field implementation_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowfieldoutputfield.doc.html "FlowFieldOutputField - Field output field implementation")

- [FlowOutputField_A wrapper for an output field contained in a published flow._](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputfield.doc.html "FlowOutputField - A wrapper for an output field contained in a published flow.")

- [FlowOutputStepsConnection_Connection Type for FlowOutputStep_](https://help.tableau.com/current/api/metadata_api/en-us/reference/flowoutputstepsconnection.doc.html "FlowOutputStepsConnection - Connection Type for FlowOutputStep")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")