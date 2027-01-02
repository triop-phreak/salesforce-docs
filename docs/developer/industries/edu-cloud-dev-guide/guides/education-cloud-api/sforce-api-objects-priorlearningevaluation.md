---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7a1cfe6448a64583ab2b61d0aae3fcbf6318940ef02c4e062d73ed9603a3f44
title: PriorLearningEvaluation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-priorlearningevaluation.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-priorlearningevaluation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 799c3983b9cf402010c25d2accf119d35c56cf3f5687b309ab0261ed24e21183
products:
  - Education
---

# PriorLearningEvaluation

Represents the evaluation of a learner's prior learning that can be used for a transfer. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's associated with the prior learning evaluation.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The contact who's associated with the prior learning evaluation.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Refers To**: Contact

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency associated with the prior learning evaluation.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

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
-   **Description**: The name of the prior learning evaluation.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ParentPriorLearningEvalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The prior learning evaluation record that's associated with all the prior learning evaluations generated in the same agent session.

    This field is a relationship field.

-   **Relationship Name**: ParentPriorLearningEval
-   **Refers To**: PriorLearningEvaluation

### Request

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The JSON request that generated the prior learning evaluation.

### Result

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The JSON response containing the details of the prior learning evaluation.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PriorLearningEvaluationChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [PriorLearningEvaluationFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [PriorLearningEvaluationHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PriorLearningEvaluationShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

