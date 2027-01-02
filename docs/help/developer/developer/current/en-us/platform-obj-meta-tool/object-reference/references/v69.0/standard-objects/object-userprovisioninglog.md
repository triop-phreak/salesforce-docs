---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 310ec424354ab5a688193b2eb07fc77890bf32e25b7888837450febcbdc2a354
title: UserProvisioningLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userprovisioninglog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprovisioninglog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb37c10543cd51e847d63ba516efd0e57ef57bea9ced791a8c7bd641f36ba0d8
products:
  - Salesforce Platform
---
# UserProvisioningLog

Represents messages generated during the process of provisioning users for third-party applications.

Some messages for this object are generated automatically by Salesforce, and others are created by the developers of the user provisioning plugin. Developers can use this object to log messages from the flow associated with the user provisioning process or the Apex plugin that calls the target system. Administrators can use this object as a log of all user provisioning activity and as a troubleshooting tool if desired behavior is missing. This object is available as a custom report type.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Details

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The value of this field depends on the log entry. For example, if the target system returns an error, the error message may be recorded in this field.

### ExternalUserId

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique identifier for the user in the target system.

### ExternalUsername

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The username set in the target system for the associated user account.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique name for this object.

### Status

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the user provisioning request. Based on the context of the log, it can contain different values, such as an HttpStatusCode.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Salesforce ID of the user making the request.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### UserProvisioningRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique identifier for the user provisioning request.

This is a relationship field.
- **Relationship name:** UserProvisioningRequest
- **Relationship type:** relationship
- **Refers to:** [UserProvisioningRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprovisioningrequest.html)

