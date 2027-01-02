---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4166a6d1e088007f2f361de1c7d7ce7b62d5699d9e95fd540c57d1e0eae60c2e
title: SequenceGapReconciliation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-sequencegapreconciliation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-sequencegapreconciliation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d72c89de2e3eb81bb832402f8e966ef5e4b6a6ba345d81ab68cde37285bab321
products:
  - Revenue Cloud
---

# SequenceGapReconciliation

Represents a missing sequence value identified during reconciliation, which can be used later to ensure there are no gaps in the sequence policy numbers. This object is available in API version 65.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules

You need the Billing Admin permission set to access this object.

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed sequence gap reconciliation record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed a sequence gap reconciliation record. If this value is null, it’s possible that the user only accessed the sequence gap reconciliation record or a related list view (`LastReferencedDate`), but not viewed the sequence gap reconciliation record itself.

### OwnerId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The ID of the user who owns a sequence gap reconciliation record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SequenceGapReconciliationNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. The reconciled sequence pattern value.

### SequencePolicyId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The parent sequence policy associated with the gap reconciliation. Deleting a sequencing policy automatically removes all its associated criteria.

This field is a relationship field.

-   **Relationship Name**: SequencePolicy
-   **Refers To**: SequencePolicy

### SequenceValue

-   **Type**: long
-   **Properties**: Filter, Group, Sort
-   **Description**: Required. The number that was missed during sequence policy generation.

### Status

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The current status of the missed number.

Valid values are `Assigned`, `Blocked`, `Unassigned`, or `Under Review`.

