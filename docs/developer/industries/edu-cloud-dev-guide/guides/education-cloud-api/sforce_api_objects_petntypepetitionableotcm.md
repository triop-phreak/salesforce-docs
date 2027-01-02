---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78e65dbe32f110363b5f6b0daf4bf891da6635c05c5a4e1f8c7ae94506f94337
title: PetnTypePetitionableOtcm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce_api_objects_petntypepetitionableotcm.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_petntypepetitionableotcm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f007c2adead7a6ad2c7840b36be0a2f5be6c805b5e026d061c348b3eb1e74e7
products:
  - Education
---

# PetnTypePetitionableOtcm

Represents junction between Petition Type and Petitionable Outcome. This object is available in API version 69.0 and later.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Petition Type Petitionable Outcome.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PetitionTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Petition Type related to the Petition Type Petitionable Outcome.

    This field is a relationship field.
-   **Relationship Name**: PetitionType
-   **Refers To**: PetitionType

### PetitionableOutcomeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Petitionable Outcome related to the Petition Type Petitionable Outcome.

    This field is a relationship field.
-   **Relationship Name**: PetitionableOutcome
-   **Refers To**: PetitionableOutcome

### RegulationClauseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Regulation Clause related to the Petition Type Petitionable Outcome.

    This field is a relationship field.
-   **Relationship Name**: RegulationClause
-   **Refers To**: RegulationClause




