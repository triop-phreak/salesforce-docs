---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b243c1f1fc5339ff2e4e1a2d735c2f0bb98cd71e59a7bed2a3630e3b5baf7df
title: BillingTreatment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-billingtreatment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingtreatment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ce3ae7b9959d401b9f888cd4f3f14aed00ff774575666150f021bfa514ca08d
products:
  - Salesforce Platform
---

# BillingTreatment

Defines how Subscription Management bills an order item. The Exclude From Billing field controls whether the order item is invoiced. Child billing treatment items control how much of the order item's balance is invoiced for each invoice across the subscription's lifecycle. Billing treatments are assigned to order items based on the parent billing policy's Billing Treatment Selection field.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingtreatment.md).

## Fields

### BillingPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the billing policy for the billing treatment.

This field is a relationship field.
- **Relationship name:** BillingPolicy
- **Relationship type:** relationship
- **Refers to:** [BillingPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingpolicy.html)

### CanChangeBillingFrequency

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Default value:** false

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Optional user-defined description of the billing treatment.

### ExcludeFromBilling

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Excludes any order items assigned to the treatment from creating billing schedules.
- **Possible values:**
  - **No** — No
  - **Yes** — Yes

### IsMilestoneBilling

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 62.0
- **Default value:** false

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the legal entity used to assign the treatment to order items when the parent billing policy's `BillingTreatmentSelection` is `LegalEntity`.

This field is a relationship field.
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Optional user-defined name for the billing treatment.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Draft or inactive billing treatments can't be assigned to order items.
- **Possible values:**
  - **Active** — Active
  - **Draft** — Draft
  - **Inactive** — Inactive

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BillingTreatmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 55.0.

