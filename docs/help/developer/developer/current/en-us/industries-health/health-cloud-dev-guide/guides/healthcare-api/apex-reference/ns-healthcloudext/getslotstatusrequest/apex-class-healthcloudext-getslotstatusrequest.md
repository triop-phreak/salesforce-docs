---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a08340d76f020d020e0e0868a7bfd9209c9b11359d433d51a3bd4573456a55d8
title: GetSlotStatusRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/getslotstatusrequest/apex-class-healthcloudext-getslotstatusrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-getslotstatusrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 158f1c9818eb3680267a0265455672786ee246dec896d3800fd406eeb4295adc
products:
  - Health
---

# GetSlotStatusRequest Class

Contains set of options to retrieve the slot status.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[GetSlotStatusRequest Properties](#getslotstatusrequest-properties)**

## GetSlotStatusRequest Properties

The following are properties for `GetSlotStatusRequest`.

- **[slotId](#slotid)**


    Unique identifier for the time period slot in the external scheduling system that’s assigned to the appointment.

- **[slotSourceSystem](#slotsourcesystem)**


    Name of the external scheduling system from which the time period slot record came from. This information comes from Healthcare Practitioner Facility.

- **[slotSourceSystemId](#slotsourcesystemid)**


    Represents the ID of the source system from which the request was sourced.

### `slotId`

Unique identifier for the time period slot in the external scheduling system that’s assigned to the appointment.

#### Signature

`public String slotId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotSourceSystem`

Name of the external scheduling system from which the time period slot record came from. This information comes from Healthcare Practitioner Facility.

#### Signature

`public String slotSourceSystem {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotSourceSystemId`

Represents the ID of the source system from which the request was sourced.

#### Signature

`public String slotSourceSystemId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
