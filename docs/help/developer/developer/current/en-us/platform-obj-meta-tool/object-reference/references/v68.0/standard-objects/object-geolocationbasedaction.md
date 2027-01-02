---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 872fc568173de34c89fedae62f85eb37a393dcc2342ee63a1ac73aa774a2752b
title: GeolocationBasedAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-geolocationbasedaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geolocationbasedaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a0fd1311e6ec56f5e802705893977bfc4bb6dbcef1ff7325f5c905bca1920dd
products:
  - Salesforce Platform
---
# GeolocationBasedAction

Represents a geolocation-based action, which is an action that’s triggered when a user enters, exits, or is within the area of the associated object.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionData

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The details of the selected action type.

### ActionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of action.
- **Possible values:**
  - **PlatformAlert** — PlatformAlert
  - **QuickAction** — QuickAction
  - **ViewRecord** — ViewRecord

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the action.

### InitialTimeInvoked

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Captures the first time the mobile worker invoked this action.

### LastTimeInvoked

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Captures the last time the mobile worker invoked this action.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the action.

### Radius

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The distance in meters from the location of the associated object that triggers the action.

### ReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the record that the action is associated with.

This field is a relationship field.
- **Relationship name:** ReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html), [ServiceTerritoryMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorymember.html)

### TriggerType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The event that triggered this action.
- **Possible values:**
  - **GeoFenceEnter** — GeoFenceEnter — Enter
  - **GeoFenceExit** — GeoFenceExit — Exit

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [GeolocationBasedActionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

