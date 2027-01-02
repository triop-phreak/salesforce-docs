---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b25461ac3f02c85592882b4ae9c8a2c46be35a78fff86ed1e6a8573fd8c04ad
title: Fields on Event Relation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-eventattendee.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-eventattendee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccdb49e090f112a0015197157f88e163b4e3314ef6f67459afc7448fe7650532
products:
  - Life Sciences
---

# Fields on Event Relation

Life Sciences Cloud fields extend the standard Event Relation object to represent a person (a user, lead, or contact) or a resource (such as a conference room) invited to an event.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### EventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Contains the ID of the event. This value can’t be changed after it’s been specified.

  This is a relationship field.

- **Relationship Name**: Event
- **Relationship Type**: Lookup
- **Refers To**: Event

### RelationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Contains the ID of the person (User, Contact, or Lead) or the resource invited to an event. When Shared Activities is enabled, `RelationId` can also contain the ID of an account, opportunity, or other object related to an event.

  This value can’t be changed after it’s been specified.

  This is a polymorphic relationship field.

- **Relationship Name**: Relation
- **Relationship Type**: Lookup
- **Refers To**: Calendar, Contact, Lead, User

**See Also**

- [_Object Reference for the Salesforce Platform_: EventRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventattendee.htm)
