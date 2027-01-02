---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73b22d30802ade0d1a4c179ddaa9fee4f85f31f255f90b2c9e0d6fb3503e11a2
title: CustomNotificationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-customnotificationtype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customnotificationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca03d869ab7355fbaa9580a73ee0e4a07d6be08ac007c421fa61f07ccad733c4
products:
  - Salesforce Platform
---

# CustomNotificationType

Stores information about custom notification types.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CustomNotifTypeName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Specifies a notification type name. The notification type name is unique within your organization. The notification type name isn’t namespaced, so it can’t be duplicated across installed packages. Maximum number of characters: 80.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies a general description of the notification type, which is displayed with the notification type name. Maximum number of characters: 255.

### Desktop

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the desktop delivery channel is enabled (`true`) or not (`false`). The default value is `false`.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the API name of the notification type.

### IsSlack

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Reserved for future use.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the language of the custom notification type. The value for this field is the language value of the org.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the notification type label.

### Mobile

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the mobile delivery channel is enabled (`true`) or not (`false`). The default value is `false`.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the namespace of the notification type, if installed with a managed package.

