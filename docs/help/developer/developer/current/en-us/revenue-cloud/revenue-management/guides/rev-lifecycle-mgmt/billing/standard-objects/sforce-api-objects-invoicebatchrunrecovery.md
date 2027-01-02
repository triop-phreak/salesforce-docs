---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac2e5661dbd5982f8780dd8c483a12f6d8369c3703d9405fdbbb880cf2671442
title: InvoiceBatchRunRecovery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-invoicebatchrunrecovery.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoicebatchrunrecovery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0687bf68d747c86e36c70cf6e1758adfca8bdecc487e30552dfb7e8f467a7b95
products:
  - Revenue Cloud
---

# InvoiceBatchRunRecovery

Represents information about the recovery procedure of an invoice batch run. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules

You need the Billing Admin permission set to access this object.

## Fields

### BatchJobId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The batch management job that's used to track the progress of the invoice batch run.

This field is a relationship field.

-   **Relationship Name**: BatchJob
-   **Refers To**: BatchJob

### Comments

-   **Type**: textarea
-   **Properties**: Filter, Nillable, Sort, Update
-   **Description**: Additional notes or comments for the invoice batch run recovery.

### CompletionTime

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the invoice batch run recovery finished processing.

### InvoiceBatchRunId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. A unique identifier of the invoice batch run that's related to this recovery run.

This field is a relationship field.

-   **Relationship Name**: InvoiceBatchRun
-   **Relationship Type**: Master-detail
-   **Refers To**: InvoiceBatchRun (the master object)

### InvoiceBatchRunRecoveryNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. A unique identifier of the recovery process for the invoice batch run.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed an invoice batch run recovery record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed an invoice batch run recovery record. If this value is null, it’s possible that the user only accessed the invoice batch run recovery record or a related list view (`LastReferencedDate`), but not viewed the invoice batch run recovery record itself.

### StartTime

-   **Type**: dateTime
-   **Properties**: Filter, Sort
-   **Description**: Required. The timestamp when the invoice batch run recovery started processing.

### Status

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
-   **Description**: Required. The final state of the recovery process for the invoice batch runs.

Valid values are `Completed`, `CompletedWithErrors`, `Failed`, or `Started`.

The default value is `Started`.

