---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99ea2c5c525e6bd5ef76eebc3ef7b32ab0915d3d49d89ab3af4b2634f72c06e3
title: Global Promotion Management Fields on Budget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/extended-standard-objects/promotions-sforce-api-objects-budget.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/promotions-sforce-api-objects-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 537e3b16a03af469b47b00e2b2dbc877ad20747ab6720842b769e076a36221b9
products:
  - Marketing
---

# Global Promotion Management Fields on Budget

Standard fields extend the Budget object for use in Global Promotion Management to represent promotion and campaign budgets. The Global Promotion Management fields on Budget are available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CampaignId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The campaign associated with the budget.

    This field is a relationship field.

-   **Relationship Name**: Campaign
-   **Refers To**: Campaign

### PromotionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The campaign associated with the budget.

    This field is a relationship field.

-   **Relationship Name**: Promotion
-   **Refers To**: Promotion

