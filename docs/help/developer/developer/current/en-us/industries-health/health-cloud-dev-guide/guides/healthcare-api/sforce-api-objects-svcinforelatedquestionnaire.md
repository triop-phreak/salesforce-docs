---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff7a775b1f8468b9d6eb721e61f50c6f3eb43f118d51acf84b8d745783043a84
title: SvcInfoRelatedQuestionnaire
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-svcinforelatedquestionnaire.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-svcinforelatedquestionnaire.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e61c0c5df323ce2ebe6500af0eaa7adfb38e0279fcef9cd97e606594a1a910f7
products:
  - Health
---

# SvcInfoRelatedQuestionnaire

Represents the questionnaire associated with a service information request or service information response coverage. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the service information related questionnaire.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RefQuestionnaireRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The OmniProcess record associated with the service information related questionnaire.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RefQuestionnaireRecord
-   **Refers To**: OmniProcess

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The parent service information request or service information response coverage record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Refers To**: ServiceInfoResponseCoverage, ServiceInformationRequest

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SvcInfoRelatedQuestionnaireChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [SvcInfoRelatedQuestionnaireFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [SvcInfoRelatedQuestionnaireHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [SvcInfoRelatedQuestionnaireShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

