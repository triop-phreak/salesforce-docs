---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5a9ee585e6c3e49072c445be8ce0a3182ad1c7fe7fc0972c4d1bb7c07c363f9
title: AppointmentProvider Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/appointmentprovider/apex-class-healthcloudext-appointmentprovider.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-appointmentprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efc0c25c956f0822b66738e8b16c86fd1f9c4b134869515adf1bf777f2873e38
products:
  - Health
---

# AppointmentProvider Class

Represents additional information about the care provider and an appointment.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[AppointmentProvider Properties](#appointmentprovider-properties)**

## AppointmentProvider Properties

The following are properties for `AppointmentProvider`.

- **[appointmentTypeCode](#appointmenttypecode)**


    Represents the code for the appointment type.

- **[careProviderId](#careproviderid)**


    Represents the ID of the care provider.

- **[npi](#npi)**


    Represents the unique National Provider Identifier that is assigned to each facility and licensed practitioner.

- **[practitionerFacilityId](#practitionerfacilityid)**


    Represents the facility ID of the practitioner.

- **[serviceTypeCode](#servicetypecode)**


    Represents the code of the service type to be performed at the appointment.

- **[sourceFacilityId](#sourcefacilityid)**


    Represents the ID in the source system of the facility where the encounter will occur.

- **[sourcePractitionerId](#sourcepractitionerid)**


    Represents the ID in the source system of the practitioner with whom the encounter will occur.

- **[sourceSystem](#sourcesystem)**


    Represents the name of the source system the provider record came from.

### `appointmentTypeCode`

Represents the code for the appointment type.

#### Signature

`public String appointmentTypeCode {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `careProviderId`

Represents the ID of the care provider.

#### Signature

`public String careProviderId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `npi`

Represents the unique National Provider Identifier that is assigned to each facility and licensed practitioner.

#### Signature

`public String npi {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `practitionerFacilityId`

Represents the facility ID of the practitioner.

#### Signature

`public String practitionerFacilityId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `serviceTypeCode`

Represents the code of the service type to be performed at the appointment.

#### Signature

`public String serviceTypeCode {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceFacilityId`

Represents the ID in the source system of the facility where the encounter will occur.

#### Signature

`public String sourceFacilityId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourcePractitionerId`

Represents the ID in the source system of the practitioner with whom the encounter will occur.

#### Signature

`public String sourcePractitionerId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `sourceSystem`

Represents the name of the source system the provider record came from.

#### Signature

`public String sourceSystem {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
