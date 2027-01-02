---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d28ce6ccefc96756915cf879207359273a99b1b708f992bd2e8eabd2f823d3b
title: Fields on Service Appointment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/health-serviceappointment-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/health-serviceappointment-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc7ca986823494afd2cefe625704a964a0b3a743ceb3d08429e2b17007b436f7
products:
  - Health
---

# Fields on Service Appointment

Standard and custom fields extend the standard Service Appointment object to represent information about a healthcare appointment.

## Fields

### StatusReason

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A higher-level category for explaining the value given as the status of the appointment. The picklist includes the following values, which can be customized:

    -   `None`—Default value.
    -   `Proposed`
    -   `NoShow`
    -   `Rejected`

