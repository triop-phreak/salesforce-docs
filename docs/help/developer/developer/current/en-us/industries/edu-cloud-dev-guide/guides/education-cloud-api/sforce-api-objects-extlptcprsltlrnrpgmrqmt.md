---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ea572d9929031d66fa0142f7188dbf9c83852857d9f82fce5de0bad4b2d4c97
title: ExtlPtcpRsltLrnrPgmRqmt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-extlptcprsltlrnrpgmrqmt.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-extlptcprsltlrnrpgmrqmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 659737ca45b6b083b8d207385c0f8e8867a36fc4abd96cd1bf0001e9ba3b1f3c
products:
  - Education
---

# ExtlPtcpRsltLrnrPgmRqmt

Represents a junction between the External Learning Participant Result and Learner Program Requirement objects. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### ExternalLearningPtcpResultId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The External Learning Participant Result related to the External Participant Result Learner Program Requirement.

    This field is a relationship field.

-   **Relationship Name**: ExternalLearningPtcpResult
-   **Refers To**: ExternalLearningPtcpResult

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LearnerProgramRequirementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Learner Program Requirement related to the External Participant Result Learner Program Requirement.

    This field is a relationship field.

-   **Relationship Name**: LearnerProgramRequirement
-   **Refers To**: LearnerProgramRequirement

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the External Participant Result Learner Program Requirement.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The identifier for the owner of the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ExtlPtcpRsltLrnrPgmRqmtHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ExtlPtcpRsltLrnrPgmRqmtOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ExtlPtcpRsltLrnrPgmRqmtShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

