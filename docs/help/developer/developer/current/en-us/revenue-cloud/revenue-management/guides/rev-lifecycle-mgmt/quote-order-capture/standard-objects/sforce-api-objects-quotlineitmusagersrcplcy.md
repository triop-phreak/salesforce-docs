---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 489c77a3c2a0de8b5af585818bb205c4ae3e645e3cd6d7641b2af92d4f344b35
title: QuotLineItmUsageRsrcPlcy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-quotlineitmusagersrcplcy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quotlineitmusagersrcplcy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6717d2b5862d66166d4ae3e31921e640391c208a94137cbbd9fae161f3373860
products:
  - Revenue Cloud
---

# QuotLineItmUsageRsrcPlcy

Represents the policies that are used for the usage resource that's associated with the usage product added in the quote line item. This object is available in API version 65.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### DrawdownOrder

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the order that's used to debit consumption of entitlements related to the usage resource from the usage entitlement bucket.

Valid values are `ExpiringFirst`, `GrantedFirst`, or `GrantedLast`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when this record was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The auto-generated identifier for the quote line item usage resource policy record. For example, QLIURP-00004 or QLIURP-4567.

### ProductUsageResourcePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product usage resource policy associated with the quote line item.

This field is a relationship field.

-   **Relationship Name**: ProductUsageResourcePolicy
-   **Refers To**: ProductUsageResourcePolicy

### QuoteLineItemId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The quote line item associated with the usage product.

This field is a relationship field.

-   **Relationship Name**: QuoteLineItem
-   **Relationship Type**: Master-detail
-   **Refers To**: QuoteLineItem (the master object)

### RatingFrequencyPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rating frequency policy associated with the usage resource related to the usage product added in the quote line item.

This field is a relationship field.

-   **Relationship Name**: RatingFrequencyPolicy
-   **Refers To**: RatingFrequencyPolicy

### UsageAggregationPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage aggregation policy associated with the usage resource related to the usage product added in the quote line item.

This field is a relationship field.

-   **Relationship Name**: UsageAggregationPolicy
-   **Refers To**: UsageResourceBillingPolicy

### UsageCommitmentPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage commitment policy associated with the usage resource related to the usage product added in the quote line item.

This field is a relationship field.

-   **Relationship Name**: UsageCommitmentPolicy
-   **Refers To**: UsageCommitmentPolicy

### UsageOveragePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage overage policy associated with the quote line item.

This field is a relationship field.

-   **Relationship Name**: UsageOveragePolicy
-   **Refers To**: UsageOveragePolicy

### UsageResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The usage resource associated with the usage product that's added in the quote line item.

This field is a relationship field.

-   **Relationship Name**: UsageResource
-   **Refers To**: UsageResource

