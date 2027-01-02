---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c83e914538e9c852da0f127519460d220781c31db16eb6d852f2e4d8a26f53d4
title: Account Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-erm-account-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-erm-account-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83b400c24bcc7608a68beba71bbabd24efb482ae20169b8309541eea04f1640f
products:
  - Health
---

# Account Custom Fields

Custom fields extend the standard Account object for use in Emergency Response Management.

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

### Monitored_at_Home__pc

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Whether a person’s condition is being monitored at their home, rather than a clinical setting.
-   **Possible values**:

    -   `No`
    -   `Yes`

### StatusGroup__pc

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Categorizes a person’s stage within the testing and monitoring process.
-   **Possible values**:

    -   `Monitored`
    -   `Positive`
    -   `Ready for intake`
    -   `Unknown`
    -   `Unmonitored`

### Testing_Status__pc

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

