---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cb5ee77f9e2b02e648042c0d0d4dd64af1f3e2994b550b2fb88c41c76538b67
title: ServiceTerritoryLocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-serviceterritorylocation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorylocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58ca1deb775c28915475b6c3409a881669b1f43eb2b5bff8195383896f99b51f
products:
  - Salesforce Platform
---
# ServiceTerritoryLocation

Represents a location associated with a particular service territory in field service.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The location that is associated with the service territory.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The associated service territory.
- **Relationship name:** ServiceTerritory
- **Relationship type:** masterdetail
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### ServiceTerritoryLocationNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Read only) Auto-generated number identifying the service territory location.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceTerritoryLocationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

- [ServiceTerritoryLocationFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceTerritoryLocationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

