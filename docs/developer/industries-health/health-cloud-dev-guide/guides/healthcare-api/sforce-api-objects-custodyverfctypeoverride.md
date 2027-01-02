---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ba2aefb657ee3a505cc419e3ea374524b544fe0dbbd2258a3c999784a4450d5
title: CustodyVerfcTypeOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-custodyverfctypeoverride.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-custodyverfctypeoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 238203a366f9af9c435e81b332cf585c8ad82983e874a3bcbe7c76db18cb450c
products:
  - Life Sciences
---

# CustodyVerfcTypeOverride

Represents information about the verification of an entry in the chain of custody. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CountryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country for which the custody event is configured.

    This field is a relationship field.

-   **Relationship Name**: Country
-   **Relationship Type**: Lookup
-   **Refers To**: GeoCountry

### CustodyVerificationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of verification required for a custody event.
-   **Possible values**:

    -   `DualSignature`
    -   `FiveSignatures`
    -   `FourSignatures`
    -   `NoSignature`
    -   `NotApplicable`
    -   `SingleSignature`
    -   `ThreeSignatures`

### DigitalVerificationSetupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The digital verification setup associated with the override.

    This field is a relationship field.

-   **Relationship Name**: DigitalVerificationSetup
-   **Relationship Type**: Lookup
-   **Refers To**: DigitalVerificationSetup

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the custody verification override record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the custody verification override record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Priority

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The priority number assigned to the conditions that apply to the custody verification.

### ServiceTerritoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service territory for which custody is being configured.

    This field is a relationship field.

-   **Relationship Name**: ServiceTerritory
-   **Relationship Type**: Lookup
-   **Refers To**: ServiceTerritory

### TaskName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The task for which the custody event is being configured.

### WorkProcedureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work procedure for which custody is being configured.

    This field is a relationship field.

-   **Relationship Name**: WorkProcedure
-   **Relationship Type**: Lookup
-   **Refers To**: WorkProcedure

### WorkTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work type for which custody is being configured.

    This field is a relationship field.

-   **Relationship Name**: WorkType
-   **Relationship Type**: Lookup
-   **Refers To**: WorkType

### WorkTypeStepId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The work type step for which custody is being configured.

    This field is a relationship field.

-   **Relationship Name**: WorkTypeStep
-   **Relationship Type**: Lookup
-   **Refers To**: WorkTypeStep

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CustodyVerfcTypeOverrideChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 60.0)

    - : Change events are available for the object.

- [CustodyVerfcTypeOverrideFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CustodyVerfcTypeOverrideHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CustodyVerfcTypeOverrideOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [CustodyVerfcTypeOverrideShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

