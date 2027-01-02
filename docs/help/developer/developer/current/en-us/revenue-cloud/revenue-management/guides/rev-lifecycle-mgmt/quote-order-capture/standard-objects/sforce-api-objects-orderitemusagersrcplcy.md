---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3f626e2d73c883edbe889a23cae66c5d2b6762ad790aec245e5553938ac52bc
title: OrderItemUsageRsrcPlcy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-orderitemusagersrcplcy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-orderitemusagersrcplcy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a0303a522f08dea475a0fde3881b687dd6097e123b5dcb616808023d62bf7d2
products:
  - Revenue Cloud
---

# OrderItemUsageRsrcPlcy

Represents the policies that are used for the usage resource that's associated with the usage product added in the order item. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DrawdownOrder

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the order that's used to debit consumption of entitlements related to the usage resource from the usage entitlement bucket.

Valid values are `ExpiringFirst`, `GrantedFirst`, or `GrantedLast`.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated number assigned to the order item for usage product grant record. For example, OIURG-4567

### OrderItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The order item associated with the usage product.

This field is a relationship field.

-   **Relationship Name**: OrderItem
-   **Relationship Type**: Master-detail
-   **Refers To**: OrderItem (the master object)

### ProductUsageResourcePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product usage resource policy associated with the usage resource related to the usage product added in the order item.

This field is a relationship field.

-   **Relationship Name**: ProductUsageResourcePolicy
-   **Refers To**: ProductUsageResourcePolicy

### RatingFrequencyPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rating frequency policy associated with the usage resource related to the usage product added in the order item.

This field is a relationship field.

-   **Relationship Name**: RatingFrequencyPolicy
-   **Refers To**: RatingFrequencyPolicy

### UsageAggregationPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage aggregation policy associated with the usage resource related to the usage product added in the order item.

This field is a relationship field.

-   **Relationship Name**: UsageAggregationPolicy
-   **Refers To**: UsageResourceBillingPolicy

### UsageCommitmentPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage commitment policy associated with the usage resource related to the usage product added in the order item.

This field is a relationship field.

-   **Relationship Name**: UsageCommitmentPolicy
-   **Refers To**: UsageCommitmentPolicy

### UsageOveragePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage overage policy associated with the usage resource related to the usage product added in the order item.

This field is a relationship field.

-   **Relationship Name**: UsageOveragePolicy
-   **Refers To**: UsageOveragePolicy

### UsageResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The usage resource associated with the usage product that's added in the order item.

This field is a relationship field.

-   **Relationship Name**: UsageResource
-   **Refers To**: UsageResource

