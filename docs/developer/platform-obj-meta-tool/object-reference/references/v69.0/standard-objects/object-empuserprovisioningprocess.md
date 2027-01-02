---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a09675c1632388160c1e0e18a3fde4c80c13c4cfc45f0846f59f44aef804986d
title: EmpUserProvisioningProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-empuserprovisioningprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-empuserprovisioningprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 882383d867ae04549a015fae9d747bd226c1799315ee896526c08de67975a5f2
products:
  - Salesforce Platform
---
# EmpUserProvisioningProcess

Represents an employee-user provisioning process.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object requires a Workplace Command Center add-on license, or an Employee Experience add-on license.

## Fields

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time that the user provisioning process ended.

### ErrorRecordCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of records that encountered an error during the user provisioning process.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the user provisioning process.

### ProcessStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the user provisioning process.
- **Possible values:**
  - **Aborted** — Aborted
  - **Cancelled** — Cancelled
  - **Failed** — Failed
  - **Finished** — Finished
  - **Initializing** — Initializing
  - **Processing** — Processing
  - **Queued** — Queued

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time that the user provisioning process started.

### SuccessRecordCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of records that were successfully provisioned during the user provisioning process.

### TotalRecordCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of records in the user provisioning process.

## Usage

Use the EmpUserProvisioningProcess to view the status of an employee-user provisioning process.

