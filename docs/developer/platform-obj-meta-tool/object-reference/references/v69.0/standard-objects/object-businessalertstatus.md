---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f27b7e403152bf742224ee0a5d21050827c10688366305c1fa058f66c6b08d0
title: BusinessAlertStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-businessalertstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businessalertstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d6b26491f64f99eae001f8f82372b130f48a70deb5e7aff76010d96184306ad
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

