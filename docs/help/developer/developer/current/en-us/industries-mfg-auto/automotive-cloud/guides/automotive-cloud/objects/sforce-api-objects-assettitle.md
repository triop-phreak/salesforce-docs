---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f012ea0326f0f419b7abad776b5ff33f45c278ec346bfbb32681490ae5cab91
title: AssetTitle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/sforce-api-objects-assettitle.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assettitle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a15ec287f59c624669bb98d0e4820ff3b46724dcd6e24b90620345d618e6dd
products:
  - Automotive
---

# AssetTitle

Represents information that establishes the legal ownership of an asset or a vehicle. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AssetId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Asset associated with the Asset Title record. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Relationship Type**: Lookup
-   **Refers To**: Asset

### `EffectiveEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the validity of the title ends.

### `EffectiveStartDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the title is issued.

### `FinancialAccountId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The active Financial Account associated with the asset or vehicle for the Asset Title record. This field is a relationship field.
-   **Relationship Name**: FinancialAccount
-   **Relationship Type**: Lookup
-   **Refers To**: FinancialAccount

### `IsActive`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Identifies whether the title is active (true) or not (false). The default value is `false`.

### `IssueFormat`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the format used to issue or transfer the asset title. Possible values are: `Electronic`, or `Paper`.

### `IssuePlaceId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The place of issue for an asset title. This field is a relationship field.
-   **Relationship Name**: IssuePlace
-   **Relationship Type**: Lookup
-   **Refers To**: GeoState

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user referenced this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user viewed this record.

### `LienStatus`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the lien status of the title. Possible values are: `Active`, `None`, `Release Requested`, or `Released`.

### `Name`

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Asset Title record.

### `TitleNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique identification number of the title.

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the type of condition of the vehicle or asset associated with the title. Possible values are: `Clean`, `Clear`, `Rebuilt`, or `Salvaged`.

### `VehicleId`

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The vehicle associated with the Asset Title record. This field is a relationship field.
-   **Relationship Name**: Vehicle
-   **Relationship Type**: Lookup
-   **Refers To**: Vehicle

### `VehicleIdentificationNumber`

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The vehicle identification number of the vehicle associated with a title.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AssetTitleChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [AssetTitleFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [AssetTitleHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

