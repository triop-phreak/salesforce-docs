---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2ea91fbb8684cb308ce0cf1626fd48eed948724edf3c41dfb6f2add76147446
title: FinServ_LifeEvent__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-lifeevent.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-lifeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82784b6798245c6d42dd7d5b865f2c1d43432cc2705498b464c441e62101c384
products:
  - Financial Services
---

# FinServ_LifeEvent__c

Represents a client’s life event, such as a birth or marriage.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Client__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Individual the life event is related to.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: If multiple currencies is enabled, contains the currency ISO code associated with the record.

### DiscussionNote__c

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Notes from past discussions.

### EventDate__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date of the life event.

### EventType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of life event. Valid values:

    -   College
    -   New Baby
    -   New Business
    -   New Home
    -   New Job
    -   Retirement

### FinancialGoal__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Financial goal that the life event is related to.

### GoalType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of financial goal implied by the life event. Valid values:

    -   Saving for College
    -   Saving for Retirement

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the goal in an external data source.

