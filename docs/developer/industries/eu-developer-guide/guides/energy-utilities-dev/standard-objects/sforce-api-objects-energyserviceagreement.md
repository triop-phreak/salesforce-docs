---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41472b88b12c0fee8e01cea51bb7c8c15e531bb3c3e96739b445ea44c2bda4ff
title: EnergyServiceAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-energyserviceagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-energyserviceagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 708e08589434a327f7c29e5be184c2f90d90ea25f76214fd58c10445db8a0385
products:
  - Energy and Utilities
---

# EnergyServiceAgreement

The services or commodities purchased by a customer, for a specified product and optionally linked to a Contract. Contracted Services can be physical goods (eg. appliances), commodity services (eg. electricity, gas or water) or other miscellaneous services (eg. homeowner insurance, boiler maintenance contract). This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Account object associated with the energy service agreement. This account is financially responsible for the energy service agreement. This field is a relationship field.
-   **Relationship Name**: Account
-   **Refers To**: Account

### ActivationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this service was activated

### BillingSchedule

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the frequency at which bills are generated such as Monthly, Quarterly or Weekly.
-   **Possible values**:

    -   `Monthly`
    -   `Quarterly`
    -   `Weekly`

### ContractId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Contract object associated with the energy service agreement. This field is a relationship field.
-   **Relationship Name**: Contract
-   **Refers To**: Contract

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date that the service agreement ends for a customer

### ExternalContractIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: External identifier of the contract that governs the energy service agreement

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Product2 object associated with the energy service agreement. This field is a relationship field.
-   **Relationship Name**: Product2
-   **Refers To**: Product2

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date that the service agreement starts for a customer

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the service.
-   **Possible values**:

    -   `Active`
    -   `Suspended`
    -   `Terminated`

### StatusChangeDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the status last changed

### StatusReason

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The details describing the status of the service

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of service.
-   **Possible values**:

    -   `Electricity`
    -   `Gas`
    -   `Water`

