---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69014a695209854e20231084ea69ab5a41c9b7efd8b9a3401807233e0a0ebca0
title: ObjectStateTransitionAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-objectstatetransitionaction.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-objectstatetransitionaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c3886fd1eaa7986717e251426c2d00a20d50bb30ebdf4506c62aa8fcbfeaa22
products:
  - Salesforce Contracts
---

# ObjectStateTransitionAction

Represents a junction between object state transition and object state action definition. State transition determines the valid transition of an object from one state to another and the state action determines which action triggers which state transition.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisplaySequence

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Determines the display order of the object state action for the associated state transition. Supports a whole number that's greater than 0 to define the order.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the object state action definition for the specified object state transition is active (True) or not (False).

The default value is `false`.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the object state action transition.

### ObjectStateActionDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The object state action definition associated with the record.

This field is a relationship field.

**Relationship Name:** ObjectStateActionDefinition

**Relationship Type:** Lookup

**Refers To:** ObjectStateActionDefinition

### ObjectStateDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The object state definition associated with the record.

This field is a relationship field.

**Relationship Name:** ObjectStateDefinition

**Relationship Type:** Lookup

**Refers To:** ObjectStateDefinition

### ObjectStateTransitionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The object state definition transition with the record.

This field is a relationship field.

**Relationship Name:** ObjectStateTransition

**Relationship Type:** Lookup

**Refers To:** ObjectStateTransition

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ObjectStateTransitionActionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[ObjectStateTransitionActionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[ObjectStateTransitionActionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[ObjectStateTransitionActionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[ObjectStateTransitionActionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

