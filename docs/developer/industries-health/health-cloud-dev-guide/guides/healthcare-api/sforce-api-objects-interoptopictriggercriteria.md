---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81a3db544553b4b773a074dbcdc53b56bb31d48dda64396f4361ecbeda8be641
title: InteropTopicTriggerCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopictriggercriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopictriggercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57745a2b44a6a80a0149cf9c3b4414dbd4e01e25e197ce8f3ec66747b184e2c1
products:
  - Health
---

# InteropTopicTriggerCriteria

Represents the criteria that trigger a notification for an interoperability topic. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AreBothRsrcStsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if both the previous and current resource statuses are required to trigger a notification.
-   **Default value**: `false`

### CreateOperationResultType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the result type when the operation type is Create.
-   **Possible values**:

    -   `Test Fails`
    -   `Test Passes`

### CriteriaExpression

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The trigger critera expressed in a machine-readable format.

### CurrentResourceStatus

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the resource after the triggering update is made.

### DeleteOperationResultType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the result when the operation type is Delete.
-   **Possible values**:

    -   `Test Fails`
    -   `Test Passes`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the interoperability topic trigger criteria.

### EventCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code of the event that triggers the notification.

    This field is a polymorphic relationship field.

-   **Relationship Name**: EventCode
-   **Refers To**: CodeSet, CodeSetBundle

### InteropTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The interoperability topic for which the trigger criteria is defined.

    This field is a relationship field.

-   **Relationship Name**: InteropTopic
-   **Relationship Type**: Master-detail
-   **Refers To**: InteropTopic (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic trigger criteria record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic trigger criteria record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the interoperability topic trigger criteria.

### OperationType

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Update
-   **Description**: Specifies the type of operation that triggers the subscription notification.

### PreviousResourceStatus

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the resource before the triggering update is made.

### Resource

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The resource for which the notification is sent.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of trigger that activates the interoperability topic.
-   **Possible values**:

    -   `EventTrigger`—Event Trigger
    -   `ResourceTrigger`—Resource Trigger

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicTriggerCriteriaChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicTriggerCriteriaFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicTriggerCriteriaHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

