---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4212226d18da11763996e773a2d89fad17e9418697a85c3a616b57cb06386226
title: AdAvailabilityViewConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-adavailabilityviewconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-adavailabilityviewconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8eda7b534f3a033df6225ea97bd3db1b1920ba162a3ee37cbec37871395ebc33
products:
  - Media
---

# AdAvailabilityViewConfig

Represents a configuration that decides how and what type of information is displayed on Media Cloud-specific pages in the org. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Media Cloud license is enabled.

## Fields

### ConfigurationKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The key to the configuration that's used to map the advertisement availability slot in the view.

### ConfigurationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of configuration that's saved for the availability view.
-   **Possible values**:

    -   `Colour Scheme`
    -   `Filter`
    -   `General Configuration`

### ConfigurationValue

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The value that's used to map the advertisement availability slot in the view.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the configuration is active (`true`) or not (`false`) in the availability view.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### MediaType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of media that's shown in the availability view.
-   **Possible values**:

    -   `Digital`
    -   `Other`
    -   `Outdoor`
    -   `Print`
    -   `Radio`
    -   `TV`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of ad availability view configuration.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created the relationship record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### PivotOn

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The pivot for the calendar availability view.
-   **Possible values**:

    -   `Ad Space Specification`
    -   `Media Content Title`
    -   `Product`

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The usage type of the calendar availability.
-   **Possible values**:

    -   `Pricing`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AdAvailabilityViewConfigFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AdAvailabilityViewConfigHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AdAvailabilityViewConfigShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

