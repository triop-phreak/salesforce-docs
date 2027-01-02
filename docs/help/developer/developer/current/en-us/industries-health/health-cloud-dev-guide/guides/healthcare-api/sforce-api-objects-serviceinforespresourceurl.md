---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2e3e5ab663030633dea662e783ffeee0da462d3e6c6262c6e2da8a83a487b4f
title: ServiceInfoRespResourceUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-serviceinforespresourceurl.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-serviceinforespresourceurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f0ced6d458d22e7896157a61243c6575a6a3843c7aba1e02d96c21d2808febf
products:
  - Health
---

# ServiceInfoRespResourceUrl

Represents the URLs of resources relevant to a service information response. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalNote

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional information about the URL.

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: A human-readable name for the URL.

### ServiceInformationResponseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The associated service information response.

    This field is a relationship field.

-   **Relationship Name**: ServiceInformationResponse
-   **Relationship Type**: Master-detail
-   **Refers To**: ServiceInformationResponse (the master object)

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of URL.

### Url

-   **Type**: url
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The URL that loads the resource.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ServiceInfoRespResourceUrlChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ServiceInfoRespResourceUrlFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ServiceInfoRespResourceUrlHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

