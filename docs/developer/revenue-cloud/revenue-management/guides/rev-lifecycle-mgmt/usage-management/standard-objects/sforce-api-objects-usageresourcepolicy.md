---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efb113506ba8229e294a629374a8cabc13009a8dc17fbc27d5a5514f71994b76
title: UsageResourcePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/standard-objects/sforce-api-objects-usageresourcepolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-usageresourcepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 132546e3ccff8936b69f64cb403a46522d9e6b108134225ae9c8a430bf950475
products:
  - Revenue Cloud
---

# UsageResourcePolicy

Represents the policies applicable to the usage resource whether it’s associated with a sellable product or not. This object is available in API version 65 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the current user last viewed or modified this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Date and time when the current user last viewed or modified this record.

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
-   **Properties**: Create, Filter, Group, Sort, Update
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

### UsageResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The usage resource associated with the usage resource policy.

This field is a relationship field.

-   **Relationship Name**: UsageResource
-   **Relationship Type**: Master-detail
-   **Refers To**: UsageResource (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[UsageResourcePolicyFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[UsageResourcePolicyHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

