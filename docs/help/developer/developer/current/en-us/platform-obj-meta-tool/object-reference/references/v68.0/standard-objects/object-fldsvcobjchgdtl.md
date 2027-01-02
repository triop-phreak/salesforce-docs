---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 356f059cf5f8459184e5d0debeec77197ee508e6d5057ebadc94b847e4d237b8
title: FldSvcObjChgDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fldsvcobjchgdtl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fldsvcobjchgdtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0ec916e283908c90ed6a573a1e82e531e76fd250d761560421c2d0007b74ce2
products:
  - Salesforce Platform
---
# FldSvcObjChgDtl

Represents the details of a change made to one of a service appointment’s tracked fields.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- - Field Service must be enabled.
- The Field Service managed package must be installed.
- The **Track the lifecycle of service appointments** setting in **Setup** **Field Service Settings** must be enabled.
- The Platform Integration User must have the Manage Service Appointment Lifecycle and the View Service Appointment Lifecycle permissions.
- To view this object, users must have the View Service Appointment Lifecycle user permission.

## Fields

### FieldChangedName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name of the field that was changed.

### FieldChangedValue

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The updated value of the field that was changed.

### FldSvcObjChgId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The parent record associated with the details of the change. The parent record has multiple detail records associated with it. Each record includes the name and the current value of the tracked fields.

This field is a relationship field.
- **Relationship name:** FldSvcObjChg
- **Relationship type:** relationship
- **Refers to:** [FldSvcObjChg](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fldsvcobjchg.html)

