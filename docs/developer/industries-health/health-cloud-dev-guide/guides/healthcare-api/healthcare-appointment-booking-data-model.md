---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a69c2562736d244752f9173dfbb3acb0918d08c834469bf4fc280e2b2ae0d5f4
title: Practitioner Availability at Facilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/healthcare-appointment-booking-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/healthcare-appointment-booking-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e913f302eb43bf264563b0e6bfd18d83d23df19be3aa584e1b3e3c602e959d12
products:
  - Health
---

# Practitioner Availability at Facilities

To book an appointment, we need to know the availability of a given practitioner at a given facility. To get this information, Health Cloud queries the specific source EHR system, using the IDs of the practitioner and the facility as stored in that source system.

## Practitioner and Facility IDs

-   The source system ID comes from the Healthcare Practitioner Facility record for the practitioner+facility combination.
-   The source system facility ID comes from an Identifier record that looks up to the Contact record for the practitioner, with the same source system as the Healthcare Practitioner Facility record.
-   The source system facility ID comes from an Identifier record that looks up to the Account record for the facility, with the same source system as the Healthcare Practitioner Facility record.

Booking an appointment against a facility alone, such as an X-Ray, lab work, or dialysis, is not supported. A practitioner must be defined for the facility, even if it is a placeholder.

![Practitioner+Facility Data Model](https://developer.salesforce.com/media/health-cloud-dev-guide/practitioner_facility_model.png)

**note:** What's the difference between an ID and an Identifier?

-   An Identifier is a record type that represents real-world identifying information about a facility or practitioner, such as dates of validity, jurisdiction, and the issuing authority.
-   An ID is a machine-generated foreign key that identifies a record in a remote EHR system.

## Appointment Type and Service Type

The source system requires Appointment Type and Service Type codes that are derived from the “visit type” (Work Type record) selected by the call center agent. These codes are configured via Work Type Code Set Bundle records, one per Work Type, with lookups to Code Set Bundle and Code Sets for the Service Type and Appointment Type codes in each Source System the org integrates with.

![Appointment Type and Service Type Data Model](https://developer.salesforce.com/media/health-cloud-dev-guide/appointment_service_type_model.png)

Appointments booked by the call center agent result in a Service Appointment record being created along with a Healthcare Practitioner Facility Appointment junction between the Service Appointment and Healthcare Practitioner Facility. The Service Appointment status field is set to `Booked` upon record creation.

![Appointment Data Model](https://developer.salesforce.com/media/health-cloud-dev-guide/appointment_model.png)

**See Also**  


-   [Provider Network Management](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-pnm-data-model.md)

