---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdb459874df8f6d67b50b84fa9261968e1f2c2cf65cb6fffbfe491379f53c3cb
title: DigitalVerfSetupDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-digitalverfsetupdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-digitalverfsetupdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c90c9bb2b5358ad53271de481545e7d20446a6c1956a667ff292ae19c16b18ae
products:
  - Life Sciences
---

# DigitalVerfSetupDetail

Stores contextual details of a digital verification setup, such as the user who does the verification, and the messages that display at the time of verification. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DesignatedVerifierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The role, user or user group associated with the digital verification setup detail.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DesignatedVerifier
-   **Relationship Type**: Lookup
-   **Refers To**: Group, ParticipantRole

### DigitalVerificationSetupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent digital verification setup associated with the digital verification setup detail.

    This field is a relationship field.

-   **Relationship Name**: DigitalVerificationSetup
-   **Relationship Type**: Lookup
-   **Refers To**: DigitalVerificationSetup

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed a record indirectly; for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the digital verification setup detail record.

### PostVerificationMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The message that is displayed after a verification is performed.

### PreVerificationMessage

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The message that is displayed before a verification is performed.

### VerifierRank

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the rank of the verifier that provides the verification.
-   **Possible values**:

    -   `FifthVerifier`
    -   `FirstVerifier`
    -   `FourthVerifier`
    -   `SecondVerifier`
    -   `ThirdVerifier`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DigitalVerfSetupDetailHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

