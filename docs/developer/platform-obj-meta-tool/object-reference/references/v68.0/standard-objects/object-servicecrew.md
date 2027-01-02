---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7bb3a851c2581fe308a353039db44db796422f5d2c744c95e5245e529ad5f8d
title: ServiceCrew
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicecrew.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrew.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc2935ba95b930aa4397c7b574e464cd1ffc09d36b7f40d6eaf4801b6272871e
products:
  - Salesforce Platform
---
# ServiceCrew

Represents a group of service resources who can be assigned to service appointments as a unit.

A service crew is a group of service resources whose combined skills and experience make them a good fit to work together on appointments. For example, a wellhead repair crew might include a hydrologist, a mechanical engineer, and an electrician.

Service appointments can only be assigned to service resources. To assign a service crew to service appointments, you must create a service resource with a resource type of Crew that represents the crew, then use the resource for assignment purposes.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### CrewSize

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of members on the crew. This field is manual, so it doesn’t auto-update when you add or remove members.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the service crew. For example, Repair Crew.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceCrewChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ServiceCrewFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceCrewHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ServiceCrewOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrewownersharingrule.md)

- [ServiceCrewShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

