---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5eb8327e653451c1061e5f8987cf3fceb0746c52851019783dfffdfa54a2e59
title: CarePractnFacilityAppt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-sforce-api-objects-carepractnfacilityappt.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-sforce-api-objects-carepractnfacilityappt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd14d15f30e73f6fffa79639116ef687d14021fce271b7303ccd293a25991227
products:
  - Health
---

# CarePractnFacilityAppt

Represents a junction object between a HealthcarePractitionerFacility (practitioner at a facility) and a ServiceAppointment (appointment). This object is available in API version 52.0 and later.



{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### HealthcarePractitionerFacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The healthcare practitioner facility scheduled for this appointment.

  This field is a relationship field.

- **Relationship Name**: HealthcarePractitionerFacility
- **Relationship Type**: Master-Detail
- **Refers To**: HealthcarePractitionerFacility

### IsRequired

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the provider is required at the appointment (`true`) or not (`false`).

  This field is available in API version 62.0 or later.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date when this record was last modified. Its label in the user interface is `Last Modified Date`.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date when this record was last viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The provider associated with the service appointment.

### ServiceAppointmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Required. The appointment associated with this record.

  This field is a relationship field.

- **Relationship Name**: ServiceAppointment
- **Relationship Type**: Lookup
- **Refers To**: ServiceAppointment

