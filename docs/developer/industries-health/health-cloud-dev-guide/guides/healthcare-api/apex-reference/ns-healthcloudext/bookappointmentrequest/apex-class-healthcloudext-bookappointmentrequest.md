---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc84f1a5ae1a8cfce465a5418e76c1651557d46269e2dd87d296f65bebad4738
title: BookAppointmentRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/bookappointmentrequest/apex-class-healthcloudext-bookappointmentrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-bookappointmentrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e811e521628e720172767028ae90929ede1d40419081a5d88f39ccc1895d3c5
products:
  - Health
---

# BookAppointmentRequest Class

Contains set of options to book a healthcare appointment.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

## Usage

To book an appointment, we need to know the availability of a given practitioner at a given facility. To get this information, Health Cloud queries the specific source EHR system, using the IDs of the practitioner and the facility as stored in that source system.

Practitioner and Facility IDs:

- The source system ID comes from the Healthcare Practitioner Facility record for the practitioner+facility combination.
- The source system facility ID comes from an Identifier record that looks up to the Contact record for the practitioner, with the same source system as the Healthcare Practitioner Facility record.
- The source system facility ID comes from an Identifier record that looks up to the Account record for the facility, with the same source system as the Healthcare Practitioner Facility record.

The source system requires Appointment Type and Service Type codes that are derived from the “visit type” (Work Type record) selected by the call center agent. These codes are configured via Work Type Code Set Bundle records, one per Work Type, with lookups to Code Set Bundle and Code Sets for the Service Type and Appointment Type codes in each Source System the org integrates with.

- **[BookAppointmentRequest Properties](#bookappointmentrequest-properties)**

## BookAppointmentRequest Properties

The following are properties for `BookAppointmentRequest`.

- **[appointmentType](#appointmenttype)**


    Represents the type of appointment, such as annual physical or intake examination.

- **[note](#note)**


    Represents optional extra information about the appointment.

- **[serviceType](#servicetype)**


    Specifies the type of service to be performed at the appointment, such as dental cleaning or surgery.

- **[slot](#slot)**


    Represents the time period slot that’s assigned to the appointment.

- **[sourceFacilityId](#sourcefacilityid)**


    Represents the ID in the source system of the facility where the encounter will occur.

- **[sourcePatientId](#sourcepatientid)**


    Represents the ID in the source system of the patient.

- **[sourcePractitionerId](#sourcepractitionerid)**


    Represents the ID in the source system of the practitioner with whom the encounter will occur.

- **[sourceSystem](#sourcesystem)**


    Represents the name of the source system the patient record came from.

### `appointmentType`

Represents the type of appointment, such as annual physical or intake examination.

#### Signature

`public String appointmentType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `note`

Represents optional extra information about the appointment.

#### Signature

`public String note {get; set;}`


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

Represents the ID in the source system of the facility where the encounter will occur.

#### Signature

`public String sourceFacilityId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourcePatientId`

Represents the ID in the source system of the patient.

#### Signature

`public String sourcePatientId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourcePractitionerId`

Represents the ID in the source system of the practitioner with whom the encounter will occur.

#### Signature

`public String sourcePractitionerId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceSystem`

Represents the name of the source system the patient record came from.

#### Signature

`public String sourceSystem {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
