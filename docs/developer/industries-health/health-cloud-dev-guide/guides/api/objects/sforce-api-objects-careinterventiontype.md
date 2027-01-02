---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e76baab9c5af0373edc9e61b49121742fac39fbcc2898363b2b96e6d2316eb9e
title: CareInterventionType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/api/objects/sforce-api-objects-careinterventiontype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careinterventiontype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a547f42ae4e094ded534f2526c6d7a17e4aa1756b458222ab092cef5b75b1d02
products:
  - Life Sciences
---

# CareInterventionType

Represents the standard, defined list of interventions maintained by an organization. Available in API version 45.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Medical vocabulary code for the intervention.

### CodeType

-   **Type**: picklist
-   **Properties**: Defaulted on Create, Filter, Group, Nillable, Sort
-   **Description**: Medical vocabulary code type for the intervention.

### Description

-   **Type**: textarea
-   **Properties**: Nillable
-   **Description**: Description of the intervention.

### HealthCareProcedureId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Procedure code for the intervention.

    This is a relationship field.

-   **Relationship Name**: HealthCareProcedure
-   **Relationship Type**: Lookup
-   **Refers To**: HealthCareProcedure

### InterventionType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The type of intervention.

### IsActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether this intervention type is active.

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
-   **Description**: Name of the intervention type.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The ID of the user who owns this record.

    This is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ProcedureCodeSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The procedure code set associated with the care intervention type.

    This is a polymorphic relationship field.

-   **Relationship Name**: ProcedureCodeSet
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareInterventionTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 60.0)

    - : Change events are available for the object.

- [CareInterventionTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [CareInterventionTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [CareInterventionTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [CareInterventionTypeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

