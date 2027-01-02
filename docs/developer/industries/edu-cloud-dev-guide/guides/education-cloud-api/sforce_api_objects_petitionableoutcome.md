---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3276a15540712be95b9626f03c968dc8756448f657db23eafa4eb44cd837bc3d
title: PetitionableOutcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce_api_objects_petitionableoutcome.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_petitionableoutcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45e65afc142ea88d136bf34fbe717508345afb30ff54c77ef9b687b4d3beddb5
products:
  - Education
---

# PetitionableOutcome

Represents information about the outcome of a petition. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
    Possible values are:
    - USD—U.S. Dollar

    The default value is USD.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the petitionable outcome.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RelatedObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The object related to the petitionable outcome.

    This field is a polymorphic relationship field.
-   **Relationship Name**: RelatedObject
-   **Refers To**: ActionPlanTemplate, ActionPlanTemplateItem, BusinessOperationsProcess, LearningProgramPlanRqmt, ProductClassification, RegulatoryCode




