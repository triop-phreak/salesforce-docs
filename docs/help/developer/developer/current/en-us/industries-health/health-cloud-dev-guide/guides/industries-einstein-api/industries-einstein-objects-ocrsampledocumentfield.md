---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16fc8f750e5c60bb0b88fd7dc982beb48ab4d1222a49ec9e7cacad3f2408dad0
title: OcrSampleDocumentField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries-einstein-api/industries-einstein-objects-ocrsampledocumentfield.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/industries-einstein-objects-ocrsampledocumentfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 230ac6c4675979080d4096ef5fdf5f9e9a9217e1061c4af86813fcf55599908e
products:
  - Health
---

# OcrSampleDocumentField

Represents the details of the field in a document whose value is extracted and mapped to a Salesforce object field. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CellColumnNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The column number of the cell storing the OCR sample document field’s value in the OCR sample document page item. Available in API version 56.0 and later.

### CellColumnSpanValue

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of columns that the cell storing the OCR sample document field’s value must span. Available in API version 56.0 and later.

### CellRowNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The row number of the cell storing the OCR sample document field’s value in the OCR sample document page item. Available in API version 56.0 and later.

### CellRowSpanValue

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of rows that the cell storing the OCR sample document field’s value must span. Available in API version 56.0 and later.

### FieldLabelMaxX

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A normalized coordinate representing the right edge of the bounding box of the key. Available in API version 52.0 and later.

### FieldLabelMaxY

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A normalized coordinate representing the bottom edge of the bounding box of the key. Available in API version 52.0 and later.

### FieldLabelMinX

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A normalized coordinate representing the left edge of the bounding box of the key. Available in API version 52.0 and later.

### FieldLabelMinY

-   **Type**: double
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A normalized coordinate representing the top edge of the bounding box of the key. Available in API version 52.0 and later.

### IsAutoExtracted

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the OCR sample document field is auto-extracted by the OCR service (`true`) or not (`false`). Available in API version 57.0 and later.
-   **Default value**: `false`

### ItemType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The type of item associated with the OCR sample document field. Available in API version 56.0 and later.

    Possible value is `TABLE`.


### KeyContent

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Content in a particular area of the document.

### OcrSampleDocumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the OCR sample document with the field.

    This field is a relationship field.

-   **Relationship Name**: OcrSampleDocument
-   **Relationship Type**: Lookup
-   **Refers To**: OcrSampleDocument

### OcrSampleDocumentPageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the OCR sample document page on which the OCR sample document field is available. Available in API version 52.0 and later.

    This field is a relationship field.

-   **Relationship Name**: OcrSampleDocumentPage
-   **Relationship Type**: Lookup
-   **Refers To**: OcrSampleDocumentPage

### OcrSampleDocumentPageItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the OCR sample document page item with the field. Available in API version 56.0 and later.

    This field is a relationship field.

-   **Relationship Name**: OcrSampleDocumentPageItem
-   **Relationship Type**: Lookup
-   **Refers To**: OcrSampleDocumentPageItem

