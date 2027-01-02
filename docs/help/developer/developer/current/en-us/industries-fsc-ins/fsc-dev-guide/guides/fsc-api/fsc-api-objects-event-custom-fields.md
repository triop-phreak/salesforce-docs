---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0019d9e7c141290742fcd796e228ee1d762cf4d17f5876486f8cfa4ce28e1c88
title: Event Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-objects-event-custom-fields.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-objects-event-custom-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 297bee417078dc5300dc85bfc4199c2efd3c2034cbe2940586d935b5c9d1a716
products:
  - Financial Services
---

# Event Custom Fields

Represents an event associated with a client. Custom fields extend the standard Event object for use in Financial Services Cloud.

## Fields

### Expectations__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Client expectations that this event relates to.

### Household__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the household associated with the client.

### NextSteps__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Next steps for this client event.

### Objectives__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Client objectives that this event relates to.

### Regarding__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The nature of the most recent interaction. Valid values:

    -   Prospecting
    -   Onboarding
    -   Client Retention
    -   Service

