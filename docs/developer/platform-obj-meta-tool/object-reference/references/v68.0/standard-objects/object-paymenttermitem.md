---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fed3eaacb00881dd970c77076bf9480070545c39c06b0361ebad43490aff8611
title: PaymentTermItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-paymenttermitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymenttermitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93ea0cc755525c6fa9de6dfde7b91263523d2e2dc095dcfd5d1a513ca6c1f629
products:
  - Salesforce Platform
---
# PaymentTermItem

Defines the attributes of a payment term that your company uses. The PaymentTermItem is used to determine the due date on invoices.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymenttermitem.md).

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** User-defined field that describes the details of the payment term item.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated sequential number, such as PTI-000001.

### PaymentTermId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the payment term that this payment term item is associated with.

This field is a relationship field.
- **Relationship name:** PaymentTerm
- **Relationship type:** masterdetail
- **Refers to:** [PaymentTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentterm.html)

### PaymentTimeframe

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the time period when the payment is expected.

The default value is `Standard`.
- **Possible values:**
  - **Standard** — Standard (default) — Indicates that payment is expected by the date specified in the payment term. If payment isn't received by the due date, the payment becomes overdue.
- **Default value:** Standard

### Period

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the number of units in the payment period. Used with the `PeriodUnit` field.

For example, to define a payment term of Net 30, enter `30` as the `Period` and select `Days` as the `PeriodUnit`.

### PeriodUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the unit of time for the payment period. Used with the `Period` field.

For example, to define a payment term of Net 30, enter `30` as the `Period` and select `Days` as the `PeriodUnit`.
- **Possible values:**
  - **Days** — Days

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies how the payment term and invoice due date are derived.

The default value is `Period-Based`.
- **Possible values:**
  - **Period-Based** — Period-Based (default) — Tells the system to use the `Period` and `PeriodUnit` fields to calculate the invoice due date.
- **Default value:** Period-Based

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PaymentTermItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

