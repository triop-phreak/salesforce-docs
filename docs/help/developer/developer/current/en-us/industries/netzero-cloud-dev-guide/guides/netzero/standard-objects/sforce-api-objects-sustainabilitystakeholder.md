---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f45bcd5b4e1d31a16f582049eabea1edd2b2d60a1355f088c78ddf6eee23df9
title: SustainabilityStakeholder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustainabilitystakeholder.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustainabilitystakeholder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ee7bc80677d1115441aaed20e9991cb06791b5f0ad9699c705f1dcb4f58695b
products:
  - Net Zero
---

# SustainabilityStakeholder

Represents the stakeholder for sustainability data, such as stakeholder for environmental, social, and governance data. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The contact or user associated with the stakeholder. This field is a polymorphic relationship field.
-   **Relationship Name**: Contact
-   **Refers To**: Contact, User

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the stakeholder.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ReferenceObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The environmental, social, and governance object associated with this stakeholder. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceObject
-   **Refers To**: StnryAssetEnvrSrc, VehicleAssetEmssnSrc

### Role

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The role of the stakeholder; for example, data collector for electricity, waste, or water.

### RoleDescription

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the stakeholder's role.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SustainabilityStakeholderHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [SustainabilityStakeholderShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

