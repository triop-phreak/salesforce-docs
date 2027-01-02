---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 566be9db2db3316b0cdafaaceccd51b5442e81cc8713be3e1c806873e70313de
title: AppointmentBase Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/appointmentbase/apex-class-healthcloudext-appointmentbase.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-healthcloudext-appointmentbase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ec46f4ce75c418387f2981a65087d027620769f947587352c32bb44b28e06db
products:
  - Health
---

# AppointmentBase Class

An abstract base class that represents the care provider or the practitioner information.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[AppointmentBase Properties](#appointmentbase-properties)**

## AppointmentBase Properties

The following are properties for `AppointmentBase`.

- **[careProviders](#careproviders)**


    Represents details about the care provider or the practitioner.

### `careProviders`

Represents details about the care provider or the practitioner.

#### Signature

`public List<healthcloudext.AppointmentProvider> careProviders {get; set;}`


#### Property Value

Type: List\<[healthcloudext.AppointmentProvider](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/appointmentprovider/apex-class-healthcloudext-appointmentprovider.md#appointmentprovider-class)>
