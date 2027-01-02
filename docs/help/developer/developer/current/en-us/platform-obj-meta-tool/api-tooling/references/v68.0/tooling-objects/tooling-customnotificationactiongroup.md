---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a85a594e063cad3ef7ff2fdd81782dc74e0ead8be152f73e461539de55d881a
title: CustomNotificationActionGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-customnotificationactiongroup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customnotificationactiongroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a546d8642bcd2734b805841406f4591eeb463614e9ba20a880e3ed179ca38aec
products:
  - Salesforce Platform
---
# CustomNotificationActionGroup

Stores information about custom notification action groups.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

**note:** CustomNotificationActionGroup is exposed in Tooling API to user profiles with the View Setup and Configuration permission. To create and edit mobile action groups, the Customize Application permission is required.

## Version

Introduced in API version 66.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### CustomNotificationTypeId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** This field is a relationship field.
- **Relationship name:** CustomNotificationType
- **Relationship type:** masterdetail
- **Refers to:** [CustomNotificationType](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customnotificationtype.html)

### GroupName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** Name of the mobile action group. Use a unique name per custom notification type.

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

