---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0e08b6082a14941ee14ce1b2358d5825b269644487ced46b62b57aafd0953c1
title: FunctionConnection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-functionconnection.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-functionconnection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fb0a53f2d41ffc1a469cac051883ec33fbe1064619a883d2f9d8a6347c1ae02
products:
  - Salesforce Platform
---
# FunctionConnection

Represents a connection between an org and Salesforce Functions.

In API version 53.0, the name of this object was changed from SfFunctionsConnection to FunctionConnection.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `undelete()`, `update()`, `upsert()`

## Fields

### Error

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The error string, if any, for the connection between the org and Salesforce Functions.

### FunctionsAccountLoginOrg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Salesforce Functions account login org.

### FunctionsAccountName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Salesforce Functions account name.

### FunctionsAccountUuid

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The unique Salesforce Functions account UUID. This is a generated ID that is not in Salesforce object ID format.

### Sequence

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** Sequence number for the record.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the connection between the org and Salesforce Functions.

The default value is 'None'. `TrustedBiDirection` indicates the connection is fully established.
- **Possible values:**
  - **Attempted** — Attempted
  - **None** — None
  - **TrustedBiDirection** — TrustedBiDirection
  - **TrustedUniDirection** — TrustedUniDirection

## Usage

FunctionConnection is not intended for direct use and should be treated as a read-only object that represents the current connection information between your org and Salesforce Functions. To create and manage connections between your org and Salesforce Functions use the steps and commands described in the [Salesforce Functions developer documentation](https://developer.salesforce.com/docs/platform/functions/guide/index.html).

FunctionConnection is not supported in Trialforce templates or org snapshots.

