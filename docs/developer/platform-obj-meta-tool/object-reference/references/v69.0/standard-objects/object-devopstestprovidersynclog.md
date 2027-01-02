---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d71b17768bc109849d07c5681d88eecbc7c4f2d986e212b84659980296f8405a
title: DevopsTestProviderSyncLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopstestprovidersynclog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestprovidersynclog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5763c4d9b0e6b1de5c418c1dc9b7f90a740b1c413b62159cfde9ec1e8da862b
products:
  - Salesforce Platform
---

# DevopsTestProviderSyncLog

Tracks synchronization activities between the DevOps framework and external test providers. It records the lifecycle of synchronization operations, including execution start and end times, status, error details, and the associated DevOps pipeline and test provider. This object enables monitoring, troubleshooting, and auditing of test provider synchronization processes.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsPipelineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the DevOps pipeline associated with this record.
- **Relationship name:** DevopsPipeline
- **Relationship type:** relationship
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html)

### DevopsTestProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the external test provider associated with this record.
- **Relationship name:** DevopsTestProvider
- **Relationship type:** relationship
- **Refers to:** [DevopsTestProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestprovider.html)

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Stores the date and time when the operation or execution completed.

### ErrorDetails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores details about errors encountered during the operation or execution.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier for the record.

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Stores the date and time when the operation or execution started.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the current status of the operation or execution.

The default value is `Passed`.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed (default)
- **Default value:** Passed

