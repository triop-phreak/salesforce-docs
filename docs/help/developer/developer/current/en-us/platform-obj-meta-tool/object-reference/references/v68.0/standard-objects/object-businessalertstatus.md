---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 481f0bd4f245a28eb4970f2a33a8bc3a506c15d22f7284a2b6e118a4d2cbcfb9
title: BusinessAlertStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-businessalertstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessalertstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1481e0df26a3ad267c17c51432dd2bc84c2ccd07803d9410e97707b7e4a6501c
products:
  - Salesforce Platform
---
# BusinessAlertStatus

Represents information about the read status of an insight alert.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The BusinessAlertStatus object is available only if the ERI Growth User or ERI Starter User license is enabled.

## Fields

### BusinessAlertId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The insight alert related to the status.

This field is a relationship field.
- **Relationship name:** BusinessAlert
- **Relationship type:** masterdetail
- **Refers to:** [BusinessAlert](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessalert.html)

### IsAlertRead

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the insight alert is read by the user (true) or not (false).

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Specifies the activation status of the insight alert.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the user who is associated with the alert.

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

