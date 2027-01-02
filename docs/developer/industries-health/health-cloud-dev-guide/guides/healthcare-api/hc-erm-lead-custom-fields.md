---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d0e02466d496b3dd37fb79def4f1b465841b78db9feef5b9b9d710370b80af6
title: Lead Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-erm-lead-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-erm-lead-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 121b7c2b26f6873c766deaaa502b36a81cbda8264a5316e7891a6e31637fb566
products:
  - Health
---

# Lead Custom Fields

Custom fields extend the standard Lead object for use in Emergency Response Management.

## Fields

### AppointmentDate

-   **Type**: date
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Date of the appointment.

### AppointmentId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Identifier of the appointment.

### StatusGroup__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Categorizes a person’s stage within the testing and monitoring process.
-   **Possible values**:

    -   `Monitored`
    -   `Positive`
    -   `Ready for intake`
    -   `Unknown`
    -   `Unmonitored`

