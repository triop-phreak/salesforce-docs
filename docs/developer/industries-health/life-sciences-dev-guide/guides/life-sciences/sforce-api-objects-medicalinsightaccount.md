---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b0243e0c4e05568cd85242d047c2af705ecd81dd46ccfff4fd42dc62aca588e
title: MedicalInsightAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-medicalinsightaccount.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-medicalinsightaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 618dce01f3d73c146a652909919991841c81118a4289060f3d84f4366e2941da
products:
  - Life Sciences
---

# MedicalInsightAccount

Represents the account that provided the medical insight.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The account associated with the medical insight. This field is a relationship field.
-   **Relationship Name**: Account
-   **Refers To**: Account

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### MedicalInsightId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The medical insight associated with the account. This field is a relationship field.
-   **Relationship Name**: MedicalInsight
-   **Relationship Type**: Master-detail
-   **Refers To**: MedicalInsight (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the medical insight account record.

### ReasonType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reason for linking the account with the medical insight.

