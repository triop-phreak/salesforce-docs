---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1ed40dca6c28e428d93b1d8a5d0caf6074be8f66d67e9693d38f3bd815e0598
title: PaymentSchedulePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-paymentschedulepolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentschedulepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc917828c07c755c2a22693aeb367e97d3fd0a87d5e56d9050b4229bf1c1b2d3
products:
  - Salesforce Platform
---
# PaymentSchedulePolicy

Contains configuration information for the payment schedule policy.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and the PaymentScheduleAutomation permission, and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentschedulepolicy.md).

## Fields

### DefaultTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The default payment schedule treatment.

This field is a relationship field.
- **Relationship name:** DefaultTreatment
- **Relationship type:** relationship
- **Refers to:** [PaymentScheduleTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentscheduletreatment.html)

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** User-entered description of the payment schedule policy.

### IsOrgDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** `true` if the payment schedule policy is the default policy for the org, otherwise `false`. An org can have a maximum of one default payment policy.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The user-entered name of the payment policy.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The payment schedule policy’s status.
- **Possible values:**
  - **Active** — Active
  - **Canceled** — Canceled
  - **Draft** — Draft
  - **Inactive** — Inactive

### TreatmentSelection

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the payment schedule treatment.
- **Possible values:**
  - **Default** — Default — use the payment schedule treatment indicated by `DefaultTreatmentId`.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentSchedulePolicyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

