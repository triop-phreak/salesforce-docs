---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4990734a3744104b1e46b811e49d7844b93f03df4f694898b403da7a95dff813
title: DecisionTblDatasetParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/tooling-api-objects-decisiontbldatasetparameter.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-decisiontbldatasetparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bee11fe1340f4fab1f900cac3f8638fa85a244f1dbe2b8bcf8339efefa42e0b
products:
  - Industry Solutions
---



# DecisionTblDatasetParameter

Represents the mapping between a decision table parameter and a field of the object selected in the dataset link. This mapping allows the decision table to know which object fields from the dataset link must be evaluated by the input fields of the decision table. This object is available in API version 51.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DatasetFieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The name of the field whose value must be compared against an input type decision table parameter when providing the outcome.

### DatasetSourceObject

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The object whose field values are evaluated by the associated decision table to provide outcomes.

### DecisionTableDatasetLinkId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The unique identifier of the associated decision table dataset link.

  This is a relationship field.

- **Relationship Name**: DecisionTableDatasetLink
- **Relationship Type**: Lookup
- **Refers To**: DecisionTableDatasetLink

### DecisionTableParameterId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The unique identifier of the associated decision table parameter.

  This is a relationship field.

- **Relationship Name**: DecisionTableParameter
- **Relationship Type**: Lookup
- **Refers To**: DecisionTableParameter

### ManageableState



- **Details**:

      - Type

        - :     ManageableState enumerated list

    - Properties

        - :     Filter, Group, Nillable, Restricted picklist, Sort

    - Description

        - :     Indicates the manageable state of the specified component that is contained in a package:

          -   `beta`
          -   `deleted`
          -   `deprecated`
          -   `deprecatedEditable`
          -   `installed`
          -   `installedEditable`
          -   `released`
          -   `unmanaged`
