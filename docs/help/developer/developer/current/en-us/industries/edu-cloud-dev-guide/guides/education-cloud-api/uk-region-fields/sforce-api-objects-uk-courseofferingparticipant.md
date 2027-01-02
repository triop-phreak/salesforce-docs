---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dab078a6f3e74ecd4d3b21c504104ba2f977befd8e435089ec8a31158b9151a0
title: CourseOfferingParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-courseofferingparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-courseofferingparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e5a779985b071c09f5e809bafb27438f136ec625ae22b54e2a4f6196c4f3a96
products:
  - Education
---

# CourseOfferingParticipant

Represents information about a student's enrollment in a Course Offering. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### CourseAttempts

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the number of times that the learner has taken the course.
-   **Possible values**:

    -   `01`—01 - Module not countable
    -   `02`—02 - Module is countable

### DistanceLearningStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the learner's distance learning status during the academic term enrollment.
-   **Possible values**:

    -   `01`—01 - Distance learning - based in the UK
    -   `02`—02 - Distance learning - based outside the UK

### IsAbroad

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the learner resides outside of the country where the educational institution is located during most of the academic term enrollment.
-   **Default value**: `false`

### IsContinuingCourse

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the course offering is continuing from a previous academic session.
-   **Default value**: `false`

### PriorExperientialLearning

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the accreditation through prior experiential learning obtained by the course offering participant.
-   **Possible values**:

    -   `01`—01 - Module taken through APEL
    -   `02`—02 - APEL module
    -   `03`—03 - Module not taken/available through APEL

### StudyLocationPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of time that the learner spends at the primary study location during the academic term enrollment.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CourseOfferingParticipantFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CourseOfferingParticipantHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CourseOfferingParticipantShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

