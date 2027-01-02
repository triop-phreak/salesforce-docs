---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 531c55ff3ee74f7f783828a7a6c9b6a315e82cb367f8cd91135b0210b720bccf
title: Slot Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/slot/apex-class-healthcloudext-slot.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-slot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4b297537f5f81bcc5373035eb8810b6e9a4e0e6ca831281852ab8fb69c5e5d0
products:
  - Health
---

# Slot Class

Represents the time period slot details for the appointment.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[Slot Properties](#slot-properties)**

## Slot Properties

The following are properties for `Slot`.

- **[slotEnd](#slotend)**


    Represents the date and time that the appointment time slot ends in ISO 8601 format, for example, 2021-02-26T21:24:31.000Z..

- **[slotStart](#slotstart)**


    Represents the date and time that the appointment time slot starts in ISO 8601 format, for example, 2021-02-26T21:24:31.000Z..

- **[slotStatus](#slotstatus)**


    Represents the status of the time slot.

- **[sourceSlotId](#sourceslotid)**


    Represents the ID of the time slot in the external scheduling system.

- **[sourceSystem](#sourcesystem)**


    Represents the name of the external scheduling system from which the record was sourced.

### `slotEnd`

Represents the date and time that the appointment time slot ends in ISO 8601 format, for example, 2021-02-26T21:24:31.000Z..

#### Signature

`public String slotEnd {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotStart`

Represents the date and time that the appointment time slot starts in ISO 8601 format, for example, 2021-02-26T21:24:31.000Z..

#### Signature

`public String slotStart {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotStatus`

Represents the status of the time slot.

#### Signature

`public String slotStatus {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

The expected value for the string is `SlotAvailable`, `SlotNotAvailable`, or `ServiceNotAvailable`.

### `sourceSlotId`

Represents the ID of the time slot in the external scheduling system.

#### Signature

`public String sourceSlotId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceSystem`

Represents the name of the external scheduling system from which the record was sourced.

#### Signature

`public String sourceSystem {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
