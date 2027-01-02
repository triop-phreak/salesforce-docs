---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93d78de2c5627f2f1233d011fc83b6e0ea334eda1ed07bf9bc9d4471ca4b067f
title: ServiceTerritoryWorkType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-serviceterritoryworktype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritoryworktype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4b35f64b88f546b4a6c488078711897bab5edd4d1546c42c008b32444a06866
products:
  - Salesforce Platform
---
# ServiceTerritoryWorkType

Represents the relationship between a ServiceTerritory object and a WorkType object for Salesforce Scheduler appointments.

## Version

Introduced in API version 44.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of this service territory-work type relationship.

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the service territory that’s related to the work type indicated in the `WorkTypeId` field.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** masterdetail
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the work type that’s related to the service territory indicated in the `ServiceTerritoryId` field.

This is a relationship field.
- **Relationship name:** WorkType
- **Relationship type:** masterdetail
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceTerritoryWorkTypeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceTerritoryWorkTypeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

