---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 393680bdadceb6720d5eb45252fcb77730987d5f3459a24ac61fc9773de9b5ea
title: CancelAppointmentResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/cancelappointmentresponse/apex-class-healthcloudext-cancelappointmentresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-cancelappointmentresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2077cb978c37728a3f9190389ee928ccead07583e27789ad997862ea81c0775
products:
  - Health
---

# CancelAppointmentResponse Class

Represents the appointment cancellation details from the external scheduling system.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[CancelAppointmentResponse Properties](#cancelappointmentresponse-properties)**

## CancelAppointmentResponse Properties

The following are properties for `CancelAppointmentResponse`.

- **[externalAppointmentId](#externalappointmentid)**


    Represents the appointment identifier from the external scheduling system.

- **[jsonResponse](#jsonresponse)**


    Represents the response from the external scheduling system encoded as JSON.

- **[serviceAppointmentId](#serviceappointmentid)**


    Represents the ID of the service appointment that you want to update.

- **[status](#status)**


    Represents the status of the healthcare appointment.

### `externalAppointmentId`

Represents the appointment identifier from the external scheduling system.

#### Signature

`public String externalAppointmentId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `jsonResponse`

Represents the response from the external scheduling system encoded as JSON.

#### Signature

`public String jsonResponse {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceAppointmentId`

Represents the ID of the service appointment that you want to update.

#### Signature

`public String serviceAppointmentId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `status`

Represents the status of the healthcare appointment.

#### Signature

`public healthcloudext.BookingStatus status {get; set;}`


#### Property Value

Type: [healthcloudext.BookingStatus](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/bookingstatus/apex-enum-healthcloudext-bookingstatus.md)
