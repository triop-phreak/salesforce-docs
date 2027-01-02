---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f4c5b214adfe6517853548b1b892b5fcc4c4a3cec2bb24b1a1ada2bea4a180b
title: LearningCourse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-learningcourse.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-learningcourse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eb7390ad8fe7f014e1aaa806ba7db216c11359b4f5d8fc8395bb85b51a12e72
products:
  - Education
---

# LearningCourse

Represents information about a course that’s required in a learning framework.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### CreditTransferScheme

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the credit transfer scheme applied to the learning course.
-   **Possible values**:

    -   `01`—01 - A UK Credit Accumulation and Transfer Scheme (CATS)
    -   `02`—02 - European Credit Transfer and Accumulation System (ECTS)
    -   `03`—03 - Provider's own scheme
    -   `90`—90 - Other Scheme
    -   `91`—91 - No Scheme

### DeliveryOrgPartnershipType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of partnership provided by the delivery organization.
-   **Possible values**:

    -   `01`—01 - Partner organisation is a franchise partner
    -   `02`—02 - Partner organisation is a collaborative partner other than a franchise partner

### DeliveryOrgPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the learning course that's delivered by the primary organization involved in delivering the course.

### FullTimePercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Percentage of a full-time course load anticipated for the learning course in a year. The percentage is a measure of the intensity of study required by the course.

### Language

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the language that all or part of the learning course content is available in.
-   **Possible values**:

    -   `01`—01 - Welsh
    -   `02`—02 - Gaidhlig
    -   `03`—03 - Irish

### PrimaryDeliveryOrganization

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the organization that delivers all or part of the learning course.

### SubjectPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the learning course module relevant to a subject.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LearningCourseHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

