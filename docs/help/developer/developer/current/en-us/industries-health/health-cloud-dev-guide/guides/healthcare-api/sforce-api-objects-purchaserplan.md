---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af9cbb485fb51b5ad5e98e589b6d396ffa6a2603d4866797773986519c03464f
title: PurchaserPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-purchaserplan.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-purchaserplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437cbe2ba8f0f5066ebaa3789e2f264c7334bc635fb4c3ce33402a556bf18f62
products:
  - Health
---

# PurchaserPlan

Represents the payer plan that a purchaser makes available to its members and members’ dependents.

## Supported Calls

create(),  delete(),  describeLayout(),  describeSObjects(),  getDeleted(),  getUpdated(),  query(),  retrieve(),  search(),  undelete(),  update(),  upsert()

## Fields

### Affiliation

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An affiliation to a government service, such as the army or navy.

### EffectiveFrom

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from which this purchaser plan is effective.

### EffectiveTo

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which this purchaser plan ceases to be effective.

### IsVerifiable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether a benefits verification can be performed on this plan.

### LineOfBusiness

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category of insurance policy that the purchaser plan belongs to. For example, whether the plan is a group health insurance, individual health insurance, etc.

    This field is available in API version 64.0 and later.


### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of this plan.

### Notes

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Notes about this payer.

### Payer

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the payer’s Account object record.

### PlanNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The plan’s reference number.

### PlanStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Indicates whether the plan is active.

### PlanType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of plan, with the following default options:

    -   PPO
    -   HMO
    -   Medicare
    -   Medicaid
    -   Workers Comp

### ServiceType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the service type offered by this plan.

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system this plan record came from.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of this plan record on its source system.

### SourceSystemModified

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date on which this plan record was last changed on the source system.

### SponsorType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of sponsor for the plan. For example, if it's self-sponsored, government-sponsored, or company-sponsored.

    This field is available in API version 64.0 and later.


## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [PurchaserPlanFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [PurchaserPlanHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PurchaserPlanOwnerSharingRule](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [PurchaserPlanShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

- [PurchaserPlanChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change data capture is available for this object.

