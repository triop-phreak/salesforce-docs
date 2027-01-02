---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b2777300868d320f36b5f9188040bc0c75e94924d8b7630b299b6244b8df7d8
title: CancelAppointmentRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/cancelappointmentrequest/apex-class-healthcloudext-cancelappointmentrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-cancelappointmentrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1ae490a5832e5c730aecd0c252cd5ab121a9a7b825ac9c41498295d9cd0a631
products:
  - Health
---

# CancelAppointmentRequest Class

Contains set of options to cancel the booked appointment.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[CancelAppointmentRequest Properties](#cancelappointmentrequest-properties)**

## CancelAppointmentRequest Properties

The following are properties for `CancelAppointmentRequest`.

- **[appointmentId](#appointmentid)**


    Unique ID of the appointment in Health Cloud. The appointment ID comes from the `ServiceAppointment` object.

- **[appointmentType](#appointmenttype)**


    Represents the type of appointment, such as annual physical or intake examination.

- **[cancelationReason](#cancelationreason)**


    Represents the reason for canceling the appointment.

- **[serviceType](#servicetype)**


    Specifies the type of service to be performed at the appointment, such as dental cleaning or surgery.

- **[slot](#slot)**


    Represents the time period slot that’s assigned to the appointment.

- **[sourceFacilityId](#sourcefacilityid)**


    Represents the healthcare facility where the encounter will occur in the external scheduling system.

- **[sourcePatientId](#sourcepatientid)**


    Represents the ID of the patient in the external scheduling system.

- **[sourcePractitionerId](#sourcepractitionerid)**


    ID of the practitioner who is performing care in the encounter.

- **[sourceSystem](#sourcesystem)**


    Name of the external scheduling system from which the record was sourced.

### `appointmentId`

Unique ID of the appointment in Health Cloud. The appointment ID comes from the `ServiceAppointment` object.

#### Signature

`public String appointmentId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `appointmentType`

Represents the type of appointment, such as annual physical or intake examination.

#### Signature

`public String appointmentType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `cancelationReason`

Represents the reason for canceling the appointment.

#### Signature

`public String cancelationReason {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceType`

Specifies the type of service to be performed at the appointment, such as dental cleaning or surgery.

#### Signature

`public String serviceType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slot`

Represents the time period slot that’s assigned to the appointment.

#### Signature

`public String slot {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceFacilityId`

Represents the healthcare facility where the encounter will occur in the external scheduling system.

#### Signature

`public String sourceFacilityId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourcePatientId`

Represents the ID of the patient in the external scheduling system.

#### Signature

`public String sourcePatientId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourcePractitionerId`

ID of the practitioner who is performing care in the encounter.

#### Signature

`public String sourcePractitionerId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceSystem`

Name of the external scheduling system from which the record was sourced.

#### Signature

`public String sourceSystem {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
