---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e55b1c360a44bf6af060b6fc3a8cd72fb475333bb9c39384d174dadb66081b6
title: ProductUsageResourcePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-productusageresourcepolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-productusageresourcepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11c2b2c3f16216e446b51d9a4d24cbe21126bad3fc7121e1f29c4b15822454ec
products:
  - Revenue Cloud
---

# ProductUsageResourcePolicy

Represents the policies applicable to the usage resource when it’s associated with a sellable product. These policies are derived from the parent usage resource and can be overridden when setting up usage modeling.This object is available in API version 65 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the current user last viewed or modified this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the current user last viewed or modified this record.

### ProductSellingModelId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The product selling model associated with this policy.

This field is a relationship field.

-   **Relationship Name**: ProductSellingModel
-   **Refers To**: ProductSellingModel

### ProductUsageResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The product usage resource associated with this policy.

This field is a relationship field.

-   **Relationship Name**: ProductUsageResource
-   **Relationship Type**: Master-detail
-   **Refers To**: ProductUsageResource (the master object)

### RatingFrequencyPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rating frequency policy associated with the usage resource.

This field is a relationship field.

-   **Relationship Name**: RatingFrequencyPolicy
-   **Refers To**: RatingFrequencyPolicy

### UsageAggregationPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage aggregation policy associated with the usage resource.

This field is a relationship field.

-   **Relationship Name**: UsageAggregationPolicy
-   **Refers To**: UsageResourceBillingPolicy

### UsageCommitmentPolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage commitment policy associated with the usage resource.

This field is a relationship field.

-   **Relationship Name**: UsageCommitmentPolicy
-   **Refers To**: UsageCommitmentPolicy

### UsageOveragePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The usage overage policy associated with the usage resource.

This field is a relationship field.

-   **Relationship Name**: UsageOveragePolicy
-   **Refers To**: UsageOveragePolicy

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ProductUsageResourcePolicyFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[ProductUsageResourcePolicyHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

