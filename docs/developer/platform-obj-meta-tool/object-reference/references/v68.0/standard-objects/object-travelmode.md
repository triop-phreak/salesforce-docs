---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdabf261337bc5ee57cd42eb8b297d670780911ecfd16dce65d0a1dd36e835c9
title: TravelMode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-travelmode.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-travelmode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c83894680612bd8012a7006a9275f4548a126fb7eb470499eed56a5a44259f2
products:
  - Salesforce Platform
---
# TravelMode

Represents a travel mode used for travel time calculations. The records include information about the type of transportation (such as Car or Walking), whether a vehicle can take toll roads, and whether a vehicle is transporting hazardous materials.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CanUseTollRoads

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the vehicle is allowed to drive on toll roads.

The default value is `false`.
- **Default value:** false

### IsTransportingHazmat

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the vehicle is transporting hazardous materials.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the travel mode.

### TransportType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Type of transportation.
- **Possible values:**
  - **Bicycle** — Bicycle
  - **Car** — Car
  - **Heavy Truck** — Heavy Truck
  - **Light Truck** — Light Truck
  - **Walking** — Walking

### TravelTimeScalingFactor

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** 1.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TravelModeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TravelModeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TravelModeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

