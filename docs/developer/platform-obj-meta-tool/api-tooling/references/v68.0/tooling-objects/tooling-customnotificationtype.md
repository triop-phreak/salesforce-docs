---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d92090b714a630d499c231c5867bf86753699af3efef4c0a1cd548fd477f1b41
title: CustomNotificationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-customnotificationtype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-customnotificationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2c3e26cd9fb1646bb07e272ccae3b4ca514c9eaca6ccd7c3bd3689994f2682e
products:
  - Salesforce Platform
---
# CustomNotificationType

Stores information about custom notification types.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

**note:** CustomNotificationType is exposed in Tooling API to user profiles with the View Setup and Configuration permission. To create and edit notification types, the Customize Application permission is required.

## Version

Introduced in API version 40.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### CustomNotifTypeName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Specifies a notification type name. The notification type name is unique within your organization. Maximum number of characters: 80.

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies a general description of the notification type, which is displayed with the notification type name. Maximum number of characters: 255.

### Desktop

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the desktop delivery channel is enabled (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the API name of the notification type.

### IsSlack

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Reserved for future use.
- **Default value:** false

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the language of the custom notification type. The value for this field is the language value of the org.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the notification type label.

### Mobile

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the mobile delivery channel is enabled (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Specifies the namespace of the notification type, if installed with a managed package.

