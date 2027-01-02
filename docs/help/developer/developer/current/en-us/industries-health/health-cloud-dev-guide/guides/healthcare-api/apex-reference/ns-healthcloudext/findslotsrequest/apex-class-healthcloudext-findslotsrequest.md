---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adf470e4c121426c767605f04cca9c21728c0f584ea432103d3e8d84d6c07071
title: FindSlotsRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/findslotsrequest/apex-class-healthcloudext-findslotsrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-findslotsrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11d81814c4c789f7ee628135ca1007dfe574e6e67e40f4d325a76663db1d2e27
products:
  - Health
---

# FindSlotsRequest Class

Contains set of options to find available time slots for providers who match the patient’s needs. This class extends the `AppointmentBase` class and inherits its properties.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[FindSlotsRequest Properties](#findslotsrequest-properties)**

## FindSlotsRequest Properties

The following are properties for `FindSlotsRequest`.

- **[slotRangeEnd](#slotrangeend)**


    Represents the start of date range for slots in ISO 8601 format, for example, 2021-02-26T21:24:31.000Z.

- **[slotRangeStart](#slotrangestart)**


    Represents the end of date range for slots in ISO 8601 format, for example , 2021-02-25T18:24:31.000Z.

- **[isNextAvailSlot](#isnextavailslot)**


    In the default Apex class, if the property is set to `True`, gets a provider's next 160 available slots for appointment scheduling. If set to `False`, gets the next 500 available slots of providers in general.

- **[patientId](#patientid)**


    Represents a patient's `AccountId`.

### `slotRangeEnd`

Represents the start of date range for slots in ISO 8601 format, for example, 2021-02-26T21:24:31.000Z.

#### Signature

`public String slotRangeEnd {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotRangeStart`

Represents the end of date range for slots in ISO 8601 format, for example , 2021-02-25T18:24:31.000Z.

#### Signature

`public String slotRangeStart {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `isNextAvailSlot`

In the default Apex class, if the property is set to `True`, gets a provider's next 160 available slots for appointment scheduling. If set to `False`, gets the next 500 available slots of providers in general.

#### Signature

`public Boolean isNextAvailSlot {get; set;}`


#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

### `patientId`

Represents a patient's `AccountId`.

#### Signature

`public Boolean patientId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
