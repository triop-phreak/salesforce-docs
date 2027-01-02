---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0408fb104a31d543d9d5aa4e57261e08a36f825f514b9fb358a61baaa825b0e
title: ServiceCrewMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-servicecrewmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrewmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82277838e49884bce5914b3ddc6a666228bd0100d6fccc842958572974f74d4b
products:
  - Salesforce Platform
---
# ServiceCrewMember

Represents a technician service resource that belongs to a service crew.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The last day that the service resource belongs to the crew. You can use this field to track employment dates for contractors.

### IsLeader

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates that the member is the crew leader.
- **Default value:** false

### ServiceCrewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The crew that the service resource belongs to.
- **Relationship name:** ServiceCrew
- **Relationship type:** masterdetail
- **Refers to:** [ServiceCrew](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrew.html)

### ServiceCrewMemberNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the service crew member.

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The service resource that belongs to the crew. Only service resources whose resource type is Technician can be added to service crews.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. The day the service resource joins the crew. Service resources can belong to multiple crews as long as their start and end dates don’t overlap.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceCrewMemberChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ServiceCrewMemberFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceCrewMemberHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

