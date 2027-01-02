---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d660c5565aa3a2a6cf52861715723970ef2fd0c159a01ec439ba4b0c3e09de9
title: GnrcVstKeyPerformanceInd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-sforce-api-objects-gnrcvstkeyperformanceind.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-sforce-api-objects-gnrcvstkeyperformanceind.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea2792dcf5079446b61471f0a97d3502a3c3195e66aef8122083c9b00d5d8b0f
products:
  - Manufacturing
---

# GnrcVstKeyPerformanceInd

Represents the key performance indicators that can be recorded while performing a task during a visit. You can compare the expected and actual metric values with the key performance indicator records. This object is available in Manufacturing Cloud in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualBooleanValue

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The actual boolean value recorded by the visitor for a key performance indicator.
-   **Possible values**:

    -   `False`
    -   `True`

### ActualDateTimeValue

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual date and time value recorded by the visitor for a key performance indicator.

### ActualDecimalValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The actual decimal value recorded by the visitor for a key performance indicator.

### ActualIntegerValue

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The actual integer value recorded by the visitor for a key performance indicator.

### ActualStringValue

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The actual string value recorded by the visitor for a key performance indicator.

### AssessmentIndDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The assessment indicator definition associated with the record.

    This field is a relationship field.

-   **Relationship Name**: AssessmentIndDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: AssessmentIndicatorDefinition

### DefinitionReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The definition record associated with the runtime record. The value is null when the definition record is created.

    This field is a relationship field.

-   **Relationship Name**: DefinitionReference
-   **Relationship Type**: Lookup
-   **Refers To**: GnrcVstKeyPerformanceInd

### ExpectedBooleanValue

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The expected boolean value defined by a manager for a key performance indicator.
-   **Possible values**:

    -   `False`
    -   `True`

### ExpectedDateTimeValue

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected date and time value defined by a manager for a key performance indicator.

### ExpectedDecimalValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The expected decimal value defined by a manager for a key performance indicator.

### ExpectedIntegerValue

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The expected integer value defined by a manager for a key performance indicator.

### ExpectedStringValue

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The expected string value defined by a manager for a key performance indicator.

### IsDefinition

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record is a definition (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Autogenerated unique identifier for the key performance indicator record.

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The sequence in which the key performance indicator can be recorded.

### UnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure associated with the key performance indicator.
-   **Default value**: `Unit`
-   **Possible values**:

    -   `Kilogram`
    -   `Litre`
    -   `Pack`
    -   `Unit`

### VisitTaskContextId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The visit task context associated with the record.

    This field is a relationship field.

-   **Relationship Name**: VisitTaskContext
-   **Relationship Type**: Lookup
-   **Refers To**: GenericVisitTaskContext

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[GnrcVstKeyPerformanceIndChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[GnrcVstKeyPerformanceIndFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[GnrcVstKeyPerformanceIndHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[GnrcVstKeyPerformanceIndOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[GnrcVstKeyPerformanceIndShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

