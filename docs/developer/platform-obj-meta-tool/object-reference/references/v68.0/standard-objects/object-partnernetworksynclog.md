---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f0f0445e22f554d8273dcd5e00aae555ae4dc07bf95554e00a18ab6b7752b1f
title: PartnerNetworkSyncLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-partnernetworksynclog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworksynclog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d95b51312bd82de70d9660586f8cfe9d7f498c894d5ad60979202ba933e4dfa7
products:
  - Salesforce Platform
---
# PartnerNetworkSyncLog

Represents the Org Sync Log tab in Salesforce, where Salesforce administrators can track the replication of record inserts and updates being performed in Organization Sync. The Connection Detail page for the replication connection also displays the Org Sync Log’s twenty most recent entries, and provides a link to the log.

## Version

Introduced in API version 33.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- The Org Sync Log tab can only be added in organizations where Organization Sync has been enabled. To add the tab to the Salesforce user interface, users must also have the “Manage Connections” user permission.

## Fields

### ConnectionEvent

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The action being replicated to the partner organization, such as a record insertion.

### ConnectionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Salesforce to Salesforce replication connection in which the replication event succeeded or failed.
- **Relationship name:** Connection
- **Relationship type:** relationship
- **Refers to:** [PartnerNetworkConnection](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnernetworkconnection.html)

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** A description of the replication event.

### EntityType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of record being inserted or updated.

### Error

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The code used to describe the replication failure or success.

### LocalRecord

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The record being inserted or updated.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 35.0
- **Description:** An item is added to the Organization Sync Log if it failed to be replicated to the linked organization. This picklist includes the following values: This field is available in API version 35.0 and later.
- **Possible values:**
  - **Failed** — Failed
  - **Resolved** — Resolved
  - **Retrying** — Retrying

