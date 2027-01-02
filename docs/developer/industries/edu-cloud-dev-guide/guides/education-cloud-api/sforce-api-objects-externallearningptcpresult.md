---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65c10fa0a69de1e63883925efd1c0a9b046ea7eb95c174c62000b062d4ab7bc3
title: ExternalLearningPtcpResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-externallearningptcpresult.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-externallearningptcpresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02bafc7f3ef35226e3b23022025390e7a5cb3b7544a196d3e15b5008d6eaa9af
products:
  - Education
---

# ExternalLearningPtcpResult

Represents the outcome of a student's participation in an external learning. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The contact of the student related to the External Learning Participant Result.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### CourseCreditTransferApplnId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Course Credit Transfer Application related to the External Learning Participant Result.

    This field is a relationship field.

-   **Relationship Name**: CourseCreditTransferAppln
-   **Refers To**: CourseCreditTransferAppln

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### DurationUnit

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the duration unit of the External Learning Participant Result.
-   **Possible values**:

    -   `Clock Hours`
    -   `Continuing Education Units`
    -   `Credit Hours`
    -   `No Credit`
    -   `Other`

### EvaluatorContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact of the evaluator related to the External Learning Participant Result.

    This field is a relationship field.

-   **Relationship Name**: EvaluatorContact
-   **Refers To**: Contact

### ExternalLearningId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The External Learning related to the External Learning Participant Result.

    This field is a relationship field.

-   **Relationship Name**: ExternalLearning
-   **Refers To**: ExternalLearning

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LetterGrade

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The letter grade achieved by the student in the external learning.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the External Learning Participant Result.

### NumericGrade

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The numeric grade achieved by the student in the external learning.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The identifier for the owner of the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### UnitsEarned

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The units earned by the student in the external learning.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ExternalLearningPtcpResultHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ExternalLearningPtcpResultOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ExternalLearningPtcpResultShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

