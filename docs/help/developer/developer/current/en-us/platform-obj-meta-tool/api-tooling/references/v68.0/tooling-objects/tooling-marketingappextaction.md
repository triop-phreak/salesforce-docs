---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f2e57f247765cb432e6cadc3c9d5757a5acaf20cf9f3fa2d803f8f9fd9f01f6
title: MarketingAppExtAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-marketingappextaction.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-marketingappextaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cbf8cb7563706d239b1e5e95026e2cf87ef74bbb0e78c58d44e16088bfa5bb5
products:
  - Salesforce Platform
---
# MarketingAppExtAction

Represents an Action Type, which is an action that you can add to Engagement Studio programs in Account Engagement and execute in a third-party app.

## Version

Introduced in API version 55.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- MarketingAppExtAction is available to customers with Account Engagement Plus, Advanced, or Premium editions.

## Fields

### ActionName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the action for internal use. Appears in the UI.

### ActionParams

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The parameters for the invocable action. Appears in the UI.

### ActionSchema

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The JSON schema for the invocable action. Appears in the UI.

### ActionSelector

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Invocable action selector. Appears in the UI.

### ApiName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This field is automatically generated, but you can supply your own value if you create the record using the API. Appears in the UI.

### Description

- **Type:** textarea
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** The description of the action for internal reference. Appears in the UI.

### IsActive

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The default value is `false`. Appears in the UI.
- **Default value:** false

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

### MarketingAppExtensionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** This field is a relationship field.
- **Relationship name:** MarketingAppExtension
- **Relationship type:** masterdetail
- **Refers to:** [MarketingAppExtension](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-marketingappextension.html)

### Version

- **Type:** double
- **Required:** No
- **Properties:** Create, Filter, Sort, Update
- **Description:** Reserved for future use.

