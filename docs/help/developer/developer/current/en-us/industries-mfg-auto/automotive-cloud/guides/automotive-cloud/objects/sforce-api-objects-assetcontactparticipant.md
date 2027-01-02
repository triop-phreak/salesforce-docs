---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d69b662e4fb89a8c6ae30a349ddf26bd9e2cac0297a6a00eb4bc52ccf009479b
title: AssetContactParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-assetcontactparticipant.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assetcontactparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 612dfaecdbffdd9bff429a226855f9dc5c67f68a2ef93783fe2122554bc5b443
products:
  - Automotive
---

# AssetContactParticipant

Represents a junction between the Asset and Contact objects describing the association between a participating contact and an asset. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AssetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The asset associated with the contact. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### `ContactId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The contact associated with the asset. This field is a relationship field.
-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### `EffectiveEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the association between the stakeholder and the vehicle ended.

### `EffectiveStartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date when the association between the stakeholder and the vehicle was initiated.

### `IsActive`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the association between the stakeholder and the vehicle is active (true) or not (false).
-   **Default value**: `false`

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the asset contact participant.

### `StakeholderRole`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the role of the associated contact.

### `UsageType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the asset contact participant. Possible values are:

-   `Automotive`
-   `FieldServiceLightning`—Field Service Lightning

### `VehicleId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The vehicle that's marked as an asset. This field is a relationship field.
-   **Relationship Name**: Vehicle
-   **Relationship Type**: Lookup
-   **Refers To**: Vehicle

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AssetContactParticipantChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [AssetContactParticipantFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [AssetContactParticipantHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

