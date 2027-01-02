---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c6cf2db3b32e8dbff2523d3b5b54eead1876d827fdbe356008a9033d60981d1
title: EmpUserProvisionProcessErr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-empuserprovisionprocesserr.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-empuserprovisionprocesserr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 600c255c8af8d64b8a7130144871ea4240d139968375d6c010a860b2cf350adc
products:
  - Salesforce Platform
---
# EmpUserProvisionProcessErr

Represents an employee-user provisioning process error.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object requires a Workplace Command Center add-on license, or an Employee Experience add-on license.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ID of the Person Account linked to the employee record associated with the error.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### EmployeeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the employee record associated with the error.

This is a relationship field.
- **Relationship name:** Employee
- **Relationship type:** relationship
- **Refers to:** [Employee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-employee.html)

### ErrorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The error code if the provisioning isn’t successful.

### ErrorMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If an error occurred, this field contains the error message.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the error.

### ProvisioningProcessId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the associated user provisioning process.

This is a relationship field.
- **Relationship name:** ProvisioningProcess
- **Relationship type:** masterdetail
- **Refers to:** [EmpUserProvisioningProcess](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-empuserprovisioningprocess.html)

## Usage

Use the EmpUserProvisionProcessErr to view the errors for an employee-user provisioning process.

