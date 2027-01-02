---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2f5ec8311009e001596f83296e7777838edd2ce2d5812593999ece34c08592a
title: Contact Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-erm-contact-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-erm-contact-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7972cf2037ac295c3acc52da71a5cf3fc5644393cb5aee04c09ba093cea57d50
products:
  - Health
---

# Contact Custom Fields

Custom fields extend the standard Contact object for use in Emergency Response Management.

## Fields

### ConditionStatus__pc

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents a person’s condition based on their most recent test or assessment.
-   **Possible values**:

    -   `Asymptomatic`
    -   `Asymptomatic - Declined to Participate`
    -   `Cured`
    -   `Evaluated - No Risk`
    -   `Symptomatic`
    -   `Symptomatic - Declined to Participate`

### Monitored_at_Home__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Whether a person’s condition is being monitored at their home, rather than a clinical setting.
-   **Possible values**:

    -   `No`
    -   `Yes`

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

### Testing_Status__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Represents the result of a person’s most recent test.
-   **Possible values**:

    -   `Negative Test`
    -   `Positive Test`
    -   `Test Results Pending`—Test Results Awaited
    -   `Test Scheduled`
    -   `Testing Recommended`
    -   `Unknown`

