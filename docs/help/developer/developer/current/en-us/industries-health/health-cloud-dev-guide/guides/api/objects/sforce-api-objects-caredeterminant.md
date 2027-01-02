---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e050f89175646d2ac924ed3a2ea84961f3a3496c7b6c7b8e32ff231f859c8d5
title: CareDeterminant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/api/objects/sforce-api-objects-caredeterminant.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-caredeterminant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 926b8683c1193d9b5cfeaa236693a298fd8449dbffbb071c3a7319f6d72e3a08
products:
  - Life Sciences
---

# CareDeterminant

Represents the determinants of health for a patient such as availability of safe housing, adequate employment, or local food markets. Available in API version 45.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### CareDeterminantTypeId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Care determinant for the patient or member.

    This is a relationship field.

-   **Relationship Name**: CareDeterminantType
-   **Relationship Type**: Lookup
-   **Refers To**: CareDeterminantType

### IsActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether this care determinant is active.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the care determinant.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who owns this record.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PatientId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Identifier for the patient or member.

    This is a relationship field.

-   **Relationship Name**: Patient
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### Priority

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Sort
-   **Description**: Priority of the determinant such as **Low** or **High**.

### SurveyResponseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Survey response related to the determinant.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareDeterminantChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_associated_objects_change_event.htm) (API version 58.0)

    - : Change events are available for the object.

- [CareDeterminantFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CareDeterminantHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CareDeterminantOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [CareDeterminantShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

