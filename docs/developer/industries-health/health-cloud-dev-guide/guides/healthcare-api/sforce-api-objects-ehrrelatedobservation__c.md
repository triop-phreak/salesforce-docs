---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c56a913022c930d0adae8af0df7cfed4d4dfc6e57c76eea80ca9449bf0ac65de
title: EhrRelatedObservation__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-ehrrelatedobservation__c.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-ehrrelatedobservation__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c569cdbb0c7739c63dd6bd2e489ebd1ad658e417f0bf60bf2d1af8d1ac30f728
products:
  - Health
---

# EhrRelatedObservation__c

Represents another observation that’s a component of a parent observation or that provides supporting information, context, or warnings about the primary observation. Examples are components, previous observations, and statements of derivation.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

This packaged object has a standard object counterpart in the Clinical Data Model. We recommend using the standard object because it’s more closely aligned with FHIR v4.0.

## Fields

### IsRestricted__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether or not this field has restricted visibility based on sharing rules.

### IsVisibleOnPatientCard__c

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group
-   **Description**: Indicates whether or not this field appears on the patient card.

### LastActivityDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Whichever of the following is the most recent:

    -   Due date of the most recent event logged against the record.
    -   Due date of the most recently closed task associated with the record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The time stamp that indicates when the current user last viewed a related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The EHR related observation name. Limit: 255 characters.

### Observation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The measurements and assertions made, regarding a patient or device, that this observation is related to.

### RelatedObservation__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The related observation. Lookup to EhrObservation__c.

### SourceSystem__c

-   **Type**: string
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: A name that identifies the system that created the record and owns update rights to it.

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The ID of an external record. This field can't be encrypted.

### SourceSystemModified__c

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The most recent date when the integration system wrote the record from the source record.

### Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of relationship that exists with the target observation. Picklist values: derived-from, has-component, has-member, interfered-by, qualified-by, replaces, and sequel-to.

### TypeCode__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of relationship that exists with the target observation.

### TypeLabel__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The human-readable label that represents the type of relationship that exists with the target observation.

### TypeSystem__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that defines the type of relationship that exists with the target observation.

## Usage

Some observations have important relationships to other observations (for example, blood pressure = systolic + diastolic) or are derived from other observations (for example, calculated apgar score). Typically an observation has either a value or a set of related observations. Some observations (for example apgar store) can have a value and related observations (for apgar, the observations from which the measure is derived).

