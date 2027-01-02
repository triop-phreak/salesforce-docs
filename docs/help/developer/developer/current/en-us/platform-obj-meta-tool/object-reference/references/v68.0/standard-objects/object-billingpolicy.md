---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 582260bbb79dc58cb4938dc727ca3023c373a18fa60b62d4227bc3c229eca12c
title: BillingPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-billingpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9e99d91fe6413e6b1205b13ead3ec2376c3bc6fa513ed48cb62087fb41f2923
products:
  - Salesforce Platform
---
# BillingPolicy

Represents a group of billing treatments, which define the rules for how to invoice a customer for an order item.

Billing policies are related to products, which pass the policy on to the resulting order items. When an order is activated, Subscription Management assigns a billing treatment to each order item based on the values in the `BillingTreatmentSelection` field. Then Subscription Management uses the billing treatment to create billing schedules.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingpolicy.md).

## Fields

### BillingTreatmentSelection

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines how Subscription Management assigns billing treatments to order items and to assets related to the billing policy.
- **Possible values:**
  - **Default** — Default — The value specified in the DefaultBillingTreatmentId field is automatically applied to order items and assets.
  - **Manual** — Manual — Users must specify the billing treatment that's applied to the order items and assets.

### DefaultBillingTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** When `BillingTreatmentSelection` has a value of `Default`, Subscription Management uses the selected billing treatment for all order items and assets related to the billing policy.

This field is a relationship field.
- **Relationship name:** DefaultBillingTreatment
- **Relationship type:** relationship
- **Refers to:** [BillingTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingtreatment.html)

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Optional user-defined description that describes the billing policy.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Optional user-defined name for the billing policy.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The billing policy's status.
- **Possible values:**
  - **Active** — Active — Indicates that the billing policy is available for use on products.
  - **Draft** — Draft — Indicates that the billing policy isn't available for use on products. Use this status when creating billing policies that aren't ready to be activated.
  - **Inactive** — Inactive — Indicates that the billing policy isn't available for use on products.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BillingPolicyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

