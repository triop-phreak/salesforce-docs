---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d94960b759a01b9101bdf98b9443acc4d508e3095e0f0261a85aebf1ecb86300
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-location.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3b5632a58d626a413833fbbf365962176b7b693fb9c319f033213e6b3dbfdda
products:
  - Education
---

# Location

Represents details about a facility, building, room, or region. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### MaximumOccupancy

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum occupancy of the location.

### OwnershipStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of ownership of the facility.
-   **Possible values**:

    -   `Leased`
    -   `Other`
    -   `Owned`
    -   `Rented`

For more information, see [Location in Salesforce Platform Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm).

