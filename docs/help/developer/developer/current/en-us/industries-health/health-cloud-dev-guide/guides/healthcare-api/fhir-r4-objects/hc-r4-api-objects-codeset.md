---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f6cd763d0f3f929732acea3e241d8e4d24d429fe8cc14178cf6a71a65d6ee5d
title: CodeSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-api-objects-codeset.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-r4-api-objects-codeset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7eb3226b5b671ec80c281f852c44225a6ae36fb74134178422dff5de9482bcb
products:
  - Life Sciences
---

# CodeSet

Represents various industry defined codes in the context of their systems and versions of those systems. These codes are used in all sorts of digital records. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The system-defined code that’s represented by this code set.

### CodeDescription

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Additional information associated with the code set.

### CodeSetKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: Represents a unique key that identifies the concept represented by code sets across different systems and versions. This key isn’t case-sensitive.

### CodeSetType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of the code set.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the code set’s effective period.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the code set is an active code set.

### IsCustomCode

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the code set is defined by a specific organization, as opposed to recognized across the industry.

### IsPrimary

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the code set is the primary code set for the concept. That is, it was selected manually by a user instead of being selected by an automated process.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The last date that the record was referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The last date that the record was viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The textual representation of the meaning of the code.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: A reference to the person who owns the code set record.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system that sets the context for the code and defines its meaning.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the code set’s effective period.

### SystemVersion

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The version of the source system the code belongs to.

## Usage

Code sets are used across multiple features and objects to represent coded, system-defined information about various entities. These codes are usually industry recognized codes from systems like LOINC or SNOMED.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CodeSetChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/sforce-api-associated-objects-change-event.md) (API version 59.0)

    - : Change events are available for the object.

