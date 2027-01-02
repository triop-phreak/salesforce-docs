---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41a0b2c595037543d206dd0b0810296dcffb72b6a5cf0adebd32f54b4e3179be
title: InteropTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopic.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93058a69eb1e991a3af75fafb6c475ef52f7a003bc099c32b6b2f35108186ca5
products:
  - Health
---

# InteropTopic

Represents the interoperability topic for which notifications are sent to subscribers. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApprovalDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the interoperability topic was approved.

### CopyrightInformation

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The copyright information of the interoperability topic.

### CopyrightLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The copyright label of the interoperability topic.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the interoperability topic.

### EffectiveEndDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The last date when the interoperability topic is effective.

### EffectiveStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The first date from when the interoperability topic is effective.

### GlobalUniqueIdentifier

-   **Type**: textarea
-   **Properties**: Create, idLookup, Update
-   **Description**: The global unique identifier of the interoperability topic definition.

### IsExperimental

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Specifies whether the interoperability topic is experimental.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic record was last referenced.

### LastReviewedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the interoperability topic was last reviewed.

### LastRevisedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the interoperability topic was last revised.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The date when the interoperability topic was last revised.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The user who owns the interoperability topic record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PublisherId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The publisher of the interoperability topic.

    This field is a relationship field.

-   **Relationship Name**: Publisher
-   **Refers To**: Account

### Purpose

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The purpose of the interoperability topic.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the interoperability topic.
-   **Possible values**:

    -   `ACTIVE`—Active
    -   `DRAFT`—Draft
    -   `RETIRED`—Retired
    -   `UNKNOWN`—Unknown

### SubscriberIdentifierType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of identifier assigned to the subscriber.

### Title

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The title of the interoperability topic.

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the interoperability topic.
-   **Possible values**:

    -   `HEALTHCLOUD`—Health Cloud

### Version

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The version of the interoperability topic.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [InteropTopicShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

