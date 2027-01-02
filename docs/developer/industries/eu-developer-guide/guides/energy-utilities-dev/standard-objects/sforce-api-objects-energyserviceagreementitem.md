---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56c95cf98d673068a0a0c88e629fe16f9f34997e0bfb33abc9bcaba4efa4aabd
title: EnergyServiceAgreementItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-energyserviceagreementitem.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-energyserviceagreementitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 530744304c24925eefbbc3f120de5cf60e4b9ecc076aaa2f63265a6295360197
products:
  - Energy and Utilities
---

# EnergyServiceAgreementItem

Represents the details of the Energy Service Agreement object such as the time, location, and pricing information.  This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Asset object associated with the energy service agreement item. This field is a relationship field.
-   **Relationship Name**: Asset
-   **Refers To**: Asset

### BillingAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Billing Profile object associated with the energy service agreement item. The billing profile corresponds to the billing entity in the legacy billing application, and is responsible for billing charges for this service. This field is a relationship field.
-   **Relationship Name**: BillingAccount
-   **Refers To**: BillingAccount

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date that the energy service agreement ends for a customer

### EnergyServiceAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Energy Service Agreement object associated with the energy service agreement item. This field is a relationship field.
-   **Relationship Name**: EnergyServiceAgreement
-   **Relationship Type**: Master-detail
-   **Refers To**: EnergyServiceAgreement (the master object)

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Location object associated with the energy service agreement. This field is a relationship field.
-   **Relationship Name**: Location
-   **Refers To**: Location

### OneTimePrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The one-time price for a service

### Product2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Product2 object associated with the energy service agreement line item. This field is a relationship field.
-   **Relationship Name**: Product2
-   **Refers To**: Product2

### RecurringPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The recurring price for a service

### RecurringPriceFrequency

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The frequency of the recurring charge for a service.
-   **Possible values**:

    -   `Annually`
    -   `Daily`
    -   `Monthly`

### ServicePointId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Service Point object associated with the energy service agreement. This field is a relationship field.
-   **Relationship Name**: ServicePoint
-   **Refers To**: ServicePoint

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The date that the energy service agreement starts for a customer

### UsagePeriod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The duration over which the estimated usage has occured
-   **Possible values**:

    -   `Annual`
    -   `Daily`
    -   `Weekly`

### UsagePrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The estimated usage price of a service

### UsageQuantity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The estimated usage quantity used to determine the usage price for this service

### UsageUnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure used to determine the estimated usage price
-   **Possible values**:

    -   `Days`
    -   `Therms`
    -   `kWH`

