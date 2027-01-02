---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30a5d1faafb0804302fc20177640c454f439c17fdf506aebf348a7050ca2d4f0
title: TenantSecurityClientApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityclientapp.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityclientapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a6e2dfdb7769aec6a45b23aa4ddd6ecfa5a7104c9c6badbc74f9f20f9d4874
products:
  - Salesforce Platform
---
# TenantSecurityClientApp

Stores details about the connected apps and external client apps authorized in a tenant that Security Center monitors. This object is available to Security Center subscribers in API version 68.0 and later.

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The action performed on the app. Possible values are Added, Removed, and Updated.

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user who performed the action.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the action was performed.

### AppName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the app.

### AppType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### AuthorizedBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The user who authorized the app.

### AuthorizedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the app was authorized.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique identifier for this detail record. This field is unique within your organization.

### IsEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the app is enabled. The default value is `false`.
- **Default value:** false

### IsUnused

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### LastUsedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the app was last used.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric counted. This field is unique within your organization.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of metric that the record represents.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the client app record.

### Policy

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The configurable policies associated with the app.

### Publisher

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The publisher of the app.

### Scopes

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The scope or scopes assigned to the connected app. A scope defines the type of protected resource that the connected app accesses.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant org where the data was captured.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant org.

### UsageBasis

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Version

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The version of the app.

