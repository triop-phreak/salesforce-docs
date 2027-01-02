---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 326e94803c333043e1938b7eb3c91c35f0e3076f1499f2ee55708661fe2daab3
title: ProblemDefRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/fhir-r4-objects/hc-r4-objects-problemdefrelationship.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-r4-objects-problemdefrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ca20e06684dc31a3b992ba7df52b3ff446f36610f0eb9a5f32b264c48d4d138
products:
  - Health
---

# ProblemDefRelationship

Represents a junction between a problem definition and a related problem definition. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### ProblemDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent problem definition record associated with the problem definition relationship. This field is a relationship field.
-   **Relationship Name**: ProblemDefinition
-   **Relationship Type**: Master-detail
-   **Refers To**: ProblemDefinition (the master object)

### RelatedProblemDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The related problem definition record associated with the problem definition relationship. This field is a relationship field.
-   **Relationship Name**: RelatedProblemDefinition
-   **Refers To**: ProblemDefinition

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProblemDefRelationshipChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [ProblemDefRelationshipHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

