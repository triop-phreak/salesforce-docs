---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3007ee866fc30106e42f1e18bd73a43bc0c80655a5d6f946c11c99de571e1767
title: FinServ_Card__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-card.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-card.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86c8be4ddc12cb5c462b906b5dc649dfca17c9f03bc91127d138eac3e32d0fa2
products:
  - Financial Services
---

# FinServ_Card__c

Represents credit or debit card associated with this financial account.

## Supported Calls

create(), delete(), describeLayout(), getDeleted(), getUpdated(), query(), retrieve(), undelete(), update(), upsert()

## Fields

### AccountHolder__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Individual credit or debit holder associated with this card.

### Active__c

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the account is active (`true`) or inactive (`false`). Default is `true`.

### BinNumber__c

-   **Type**: double
-   **Properties**: CreateFilter, Nillable, SortUpdate
-   **Description**: Bank Identification number for this account.

### FinancialAccount__c

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Financial account associated with this card.

### OwnershipType__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Type of ownership for this card. Valid values:

    -   Primary
    -   Authorized
    -   Other

### SourceSystemId__c

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: ID that uniquely identifies the financial account in an external data source.

### ValidUntil__c

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Date card is no longer valid.

