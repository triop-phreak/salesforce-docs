---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b86905498b2f873cc5a69342b60c2cec5effe041404c72f63b06d50d3ae666b6
title: InvoiceBatchRunRecovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-invoicebatchrunrecovery.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrunrecovery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f71d1d997218b7ece40574ede03d0d4c09f25685b9e747e20ba2c816a59fb62
products:
  - Salesforce Platform
---
# InvoiceBatchRunRecovery

Provides information about an invoice batch run recovery procedure.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrunrecovery.md).

## Fields

### Comments

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Optional user-defined information about the scheduler.

### CompletionTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the invoice batch run recovery procedure was completed.

### InvoiceBatchRunId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique identifier of the invoice batch run related to this recovery run.

This field is a relationship field.
- **Relationship name:** InvoiceBatchRun
- **Relationship type:** masterdetail
- **Refers to:** [InvoiceBatchRun](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicebatchrun.html)

### InvoiceBatchRunRecoveryNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique identifier of the invoice batch run recovery process.

### StartTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The timestamp when the invoice batch run recovery started.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The final state of the invoice batch run recovery process.

The default value is `Started`.
- **Possible values:**
  - **Completed** — Completed — The recovery run successfully reset all billing schedules to `Ready for Invoicing`.
  - **CompletedWithErrors** — CompletedWithErrors — Some, but not all, billing schedules included in the recovery run were reset to `Ready for Invoicing`. The billing schedules that were recovered are included in the next scheduled invoice batch run. The billing schedules that weren’t successfully recovered must be manually reset to `Ready for Invoicing` so they can be processed.
  - **Failed** — Failed — The recovery run was unable to complete the reset process.
  - **Started** — Started (default) — Indicates that the recovery run reset process began, is ongoing, and has not yet produced a result.
- **Default value:** Started

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [InvoiceBatchRunRecoveryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [InvoiceBatchRunRecoveryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [InvoiceBatchRunRecoveryHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [InvoiceBatchRunRecoveryOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [InvoiceBatchRunRecoveryShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

