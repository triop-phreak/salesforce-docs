---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0de8ae2808b2e87df5cdd62581ec21269cc2d00e46f801d3cdc8ecc715970d6
title: AsgnRsrcApptSchdEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-asgnrsrcapptschdevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-asgnrsrcapptschdevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48d1b1cc5af7898fefa822124583d613ac3dded111a13a12a53c7b2e69197ee8
products:
  - Salesforce Platform
---

# AsgnRsrcApptSchdEvent

Represents the assigned resources that are part of various platform events. This object is included in a streamed notification received on the channels for the parent platform events. You can’t subscribe to the AsgnRsrcApptSchdEvent channel directly. This object is available in API version 50.0 and later.

## Supported Calls

`describeSObjects()`

## Parent Platform Events

-   AppointmentSchedulingEvent
-   ServiceAppointmentEvent

## Fields

### `AssignedResourceId`

**Type:** string

**Properties:** Nillable

**Description:** ID of the assigned resource.

### `ChangedFields`

**Type:** complexvalue

**Properties:** Nillable

**Description:** A list of fields that changed.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `IsPrimaryResource`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether the resource is primary.

### `IsRequiredResource`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether the resource is required.

### `ServiceResourceId`

**Type:** string

**Properties:** Nillable

**Description:** ID of the service resource assigned to the event.

### `ServiceResourceUserEmail`

**Type:** string

**Properties:** Nillable

**Description:** Email of the service resource user assigned to the event.

### `ServiceResourceUserId`

**Type:** string

**Properties:** Nillable

**Description:** ID of the user record associated with the service resource assigned to the event.

### `ServiceResourceUserName`

**Type:** string

**Properties:** Nillable

**Description:** Username as per the user record associated with the service resource assigned to the event.

## Example

This example shows the assigned resources associated with the event.

```nolang
{
  "IsPrimaryResource": true,
  "ServiceResourceUserName": "Rachel Adams",
  "ServiceResourceUserId": "005xx000001X7dl",
  "AssignedResourceId": "03rxx0000004gLc",
  "ServiceResourceId": "0Hnxx0000004C92",
  "ServiceResourceUserEmail": "ra@example.com",
  "IsRequiredResource": true
}
```

