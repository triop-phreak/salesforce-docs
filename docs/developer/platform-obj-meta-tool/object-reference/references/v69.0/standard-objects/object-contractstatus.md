---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9612d449baa644db2aeeb3ac1947e77f91dcba0ed6a34d7b5d5bf28250810681
title: ContractStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contractstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3353f860ea40c6604b14ca875bdd835959e9f5adef51d44949eff3d9956515b1
products:
  - Salesforce Platform
---

# ContractStatus

Represents the status of a Contract, such as Draft, InApproval, Activated, Terminated, or Expired.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this object’s name.

## Version

Introduced in API version 3.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 36.0
- **Description:** Uniquely identifies a picklist value so it can be retrieved without using an id or primary label.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this is the default contract status value (`true`) or not (`false`) in the picklist.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Label for this contract status value. This display value is the internal label that does not get translated.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the contract status picklist. These numbers are not guaranteed to be sequential, as some previous contract status values might have been deleted.

### StatusCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Code indicating the status of a contract. One of the following values: Two other values (`Terminated` and `Expired`) are defined but are not available for use via the API.
- **Possible values:**
  - **Draft** — Draft
  - **InApproval** — InApproval
  - **Activated** — Activated

## Usage

This object represents a value in the contract status picklist. The contract status picklist provides additional information about the status of a Contract, such as its current state (`Draft`, `InApproval`, or `Activated`). You can query these records to retrieve the set of values in the contract status picklist, and then use that information while processing Contract objects to determine more information about a given contract. For example, the application could test whether a given contract is activated based on its `Status` value and the value of the `StatusCode` property in the associated ContractStatus object.

