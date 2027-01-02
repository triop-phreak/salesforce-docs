---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bf674672b05f59107da2989a71bf0159fbd8b1c1980f85fadc1b67a21465236
title: InteropTopicNtfcnResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-interoptopicntfcnresource.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-interoptopicntfcnresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 370d3eb6f8a6dc4b1ce3710cd6a0fa82fc2fd2cf310ca60fd10b803dc2b238ba
products:
  - Health
---

# InteropTopicNtfcnResource

Represents the notification resource for an interoperability topic. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IncludedRelaRsrcFieldSpec

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Any additional related resource fields specification that may be included in the notification.

### IncludedResourceFieldSpec

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The resource fields specification that should be included in the notification.

### InteropTopicId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The interoperability topic for which the notification resource is specified.

    This field is a relationship field.

-   **Relationship Name**: InteropTopic
-   **Relationship Type**: Master-detail
-   **Refers To**: InteropTopic (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic notification resource record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the interoperability topic notification resource record was last viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the interoperability topic notification resource.

### Resource

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The resource for which the notification is sent.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InteropTopicNtfcnResourceChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [InteropTopicNtfcnResourceFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [InteropTopicNtfcnResourceHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

