---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e959de3d483d8585246465fd39e8110fa4b9c674dcc5134b048c5e5d084c7ad2
title: SvcCatalogItemDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-svccatalogitemdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-svccatalogitemdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa3f8a217f3c5f3057d482e3c1c252e7f937130756edf5bdd01e8802c1eaf8a
products:
  - Salesforce Platform
---
# SvcCatalogItemDef

Represents a service catalog item that can be requested by a service catalog user.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, get the Service Catalog Access permission set license, Employee Productivity Starter license, or Employee Productivity Plus add-on license.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The definition of the catalog item. This field is visible on the Service Catalog page.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique developer name for the catalog item.

### FlowId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Flow
- **Relationship type:** relationship
- **Refers to:** FlowDefinition

### FlowName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The flow called when the user navigates to the request page for the catalog item.

### FulfillmentFlowId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The ID of the fulfillment flow.

This field is a relationship field.
- **Relationship name:** FulfillmentFlow
- **Relationship type:** relationship
- **Refers to:** SvcCatalogFulfillmentFlow

### ImageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The image ID used for the catalog item.

This field is a relationship field.
- **Relationship name:** Image
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### ImageReference

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** Derived field from `ImageId` to expose `ContentAssetId` on item definitions.

### InternalNotes

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A place for the Service Catalog Builder to leave internal notes about the catalog item.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 59.0
- **Description:** Derived field from `Status` to indicate whether the service catalog item is active.

The default value is `false`.
- **Default value:** false

### IsAvailableToAllCustomers

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Indicates whether the Service Catalog item is available to all customers. The default value is `false`.

### IsFeatured

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Specifies whether a catalog item is marked as a favorite for the org. Favorites display as a featured item on the Service Catalog home page.

The default value is `false`.
- **Default value:** false

### IsGuestAccessible

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Indicates whether the Service Catalog item can be accessed by guest users. The default value is `false`.

### IsOutOfSync

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 58.0
- **Description:** Indicates whether the fulfillment flow that the Service Catalog item is based on has been updated.

The default value is `false`. If value is `true`, try updating and saving the service catalog item again.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Supported languages for catalog items.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The label for this Service Catalog Item Definition value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Product

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 59.0
- **Description:** The product associated with the Service Catalog item. The value is derived from `UsageType`.
- **Possible values:**
  - **FinancialServices** — FinancialServices
  - **ServiceCatalog** — ServiceCatalog — Default

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Allows the Service Catalog Builder to control whether the flow is displayed to users within the Service Catalog.
- **Possible values:**
  - **Deprecated** — Deprecated
  - **Draft** — Draft — Default
  - **PendingChanges** — PendingChanges
  - **Published** — Published

### UsageType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The business type for which the Service Catalog is used.
- **Possible values:**
  - **CustomerService** — CustomerService
  - **Employee** — Employee — Default
  - **FinancialServices** — FinancialServices
  - **Industry** — Industry

