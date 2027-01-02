---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66cb06a34c1e531e04278d4864d26a2beeb45a633818b73c2a162cb47e56c0f0
title: BookAppointmentResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/bookappointmentresponse/apex-class-healthcloudext-bookappointmentresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-bookappointmentresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09fea9b041c9adac0ab5a3ce7cad848431f8ec6e76f306c2e92066557f1c1a1f
products:
  - Health
---

# BookAppointmentResponse Class

Represents the appointment booking details from the external scheduling system.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[BookAppointmentResponse Properties](#bookappointmentresponse-properties)**

## BookAppointmentResponse Properties

The following are properties for `BookAppointmentResponse`.

- **[appointmentId](#appointmentid)**


    Represents the unique identifier of the appointment in Health Cloud.

- **[jsonResponse](#jsonresponse)**


    Represents the response from the external scheduling system encoded as JSON.

- **[note](#note)**


    Represents optional extra information added to the appointment.

- **[patientId](#patientid)**


    Represents the unique identifier of the patient in Health Cloud.

- **[slotEnd](#slotend)**


    Represents the date and time that the available time slot ends.

- **[slotStart](#slotstart)**


    Represents the date and time that the available time slot starts.

- **[sourceAppointmentId](#sourceappointmentid)**


    Represents the unique identifier of the appointment in the source system.

- **[sourcePatientId](#sourcepatientid)**


    Represents the ID of the patient in the source system.

- **[sourceSystem](#sourcesystem)**


    Represents the name of the external scheduling system from which the record was sourced.

- **[status](#status)**


    Represents the status of the appointment.

### `appointmentId`

Represents the unique identifier of the appointment in Health Cloud.

#### Signature

`public String appointmentId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `jsonResponse`

Represents the response from the external scheduling system encoded as JSON.

#### Signature

`public String jsonResponse {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `note`

Represents optional extra information added to the appointment.

#### Signature

`public String note {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `patientId`

Represents the unique identifier of the patient in Health Cloud.

#### Signature

`public String patientId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotEnd`

Represents the date and time that the available time slot ends.

#### Signature

`public String slotEnd {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `slotStart`

Represents the date and time that the available time slot starts.

#### Signature

`public String slotStart {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceAppointmentId`

Represents the unique identifier of the appointment in the source system.

#### Signature

`public String sourceAppointmentId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourcePatientId`

Represents the ID of the patient in the source system.

#### Signature

`public String sourcePatientId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceSystem`

Represents the name of the external scheduling system from which the record was sourced.

#### Signature

`public String sourceSystem {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `status`

Represents the status of the appointment.

#### Signature

`public healthcloudext.BookingStatus status {get; set;}`


#### Property Value

Type: [healthcloudext.BookingStatus](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/bookingstatus/apex-enum-healthcloudext-bookingstatus.md)
