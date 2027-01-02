---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbd74849fd5c88862d9fa8c7186a928c52a106249d3064620c82d9e14adb2f60
title: StoreIntegratedService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-storeintegratedservice.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-storeintegratedservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07db7cbe32f76300fb921039f074bb11c864273ff2123a63d360cb52f3ba8890
products:
  - Salesforce Platform
---
# StoreIntegratedService

Represents an association between an integration and a store.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The StoreIntegratedService object is available only if the B2B Commerce license is enabled.

## Fields

### Integration

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The integration ID.

Possible values are:

- If the integration is a RegisteredExternalService:
 - The ID of the RegisteredExternalService OR
 - [ServiceProviderType]__[DeveloperName]
 - ServiceProviderType: Price, Inventory, Tax, or Shipment
 - DeveloperName of RegisteredExternalService
- If the integration is a PaymentGateway:
 - The ID of the PaymentGateway
- If the integration is a Flow:
 - [ServiceProviderType]__[NamespacePrefix]__[ApiName]
 - If NamespacePrefix is null, it’s [ServiceProviderType]__[ApiName]
 - ServiceProviderType: Flow
 - ApiName and NamespacePrefix of FlowDefinitionView
- If the integration is the Salesforce Standard pricing:
 - [ServiceProviderType]__B2B_STOREFRONT__StandardPricing
 - ServiceProviderType: Price
- **Possible values:**
  - **If the integration is a RegisteredExternalService: The ID of the RegisteredExternalService OR [ServiceProviderType]__[DeveloperName] ServiceProviderType: Price, Inventory, Tax, or Shipment DeveloperName of RegisteredExternalService** — If the integration is a RegisteredExternalService: The ID of the RegisteredExternalService OR [ServiceProviderType]__[DeveloperName] ServiceProviderType: Price, Inventory, Tax, or Shipment DeveloperName of RegisteredExternalService
  - **The ID of the RegisteredExternalService OR** — The ID of the RegisteredExternalService OR
  - **[ServiceProviderType]__[DeveloperName] ServiceProviderType: Price, Inventory, Tax, or Shipment DeveloperName of RegisteredExternalService** — [ServiceProviderType]__[DeveloperName] ServiceProviderType: Price, Inventory, Tax, or Shipment DeveloperName of RegisteredExternalService
  - **ServiceProviderType: Price, Inventory, Tax, or Shipment** — ServiceProviderType: Price, Inventory, Tax, or Shipment
  - **DeveloperName of RegisteredExternalService** — DeveloperName of RegisteredExternalService
  - **If the integration is a PaymentGateway: The ID of the PaymentGateway** — If the integration is a PaymentGateway: The ID of the PaymentGateway
  - **The ID of the PaymentGateway** — The ID of the PaymentGateway
  - **If the integration is a Flow: [ServiceProviderType]__[NamespacePrefix]__[ApiName] If NamespacePrefix is null, it’s [ServiceProviderType]__[ApiName] ServiceProviderType: Flow ApiName and NamespacePrefix of FlowDefinitionView** — If the integration is a Flow: [ServiceProviderType]__[NamespacePrefix]__[ApiName] If NamespacePrefix is null, it’s [ServiceProviderType]__[ApiName] ServiceProviderType: Flow ApiName and NamespacePrefix of FlowDefinitionView
  - **[ServiceProviderType]__[NamespacePrefix]__[ApiName]** — [ServiceProviderType]__[NamespacePrefix]__[ApiName]
  - **If NamespacePrefix is null, it’s [ServiceProviderType]__[ApiName] ServiceProviderType: Flow ApiName and NamespacePrefix of FlowDefinitionView** — If NamespacePrefix is null, it’s [ServiceProviderType]__[ApiName] ServiceProviderType: Flow ApiName and NamespacePrefix of FlowDefinitionView
  - **ServiceProviderType: Flow** — ServiceProviderType: Flow
  - **ApiName and NamespacePrefix of FlowDefinitionView** — ApiName and NamespacePrefix of FlowDefinitionView
  - **If the integration is the Salesforce Standard pricing: [ServiceProviderType]__B2B_STOREFRONT__StandardPricing ServiceProviderType: Price** — If the integration is the Salesforce Standard pricing: [ServiceProviderType]__B2B_STOREFRONT__StandardPricing ServiceProviderType: Price
  - **[ServiceProviderType]__B2B_STOREFRONT__StandardPricing ServiceProviderType: Price** — [ServiceProviderType]__B2B_STOREFRONT__StandardPricing ServiceProviderType: Price
  - **ServiceProviderType: Price** — ServiceProviderType: Price

### ServiceProviderType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The type of integration service provider.
- **Possible values:**
  - **Flow** — Flow
  - **Inventory** — Inventory
  - **Payment** — Payment
  - **Price** — Price
  - **Promotions** — Promotions
  - **Shipment** — Shipment
  - **Tax** — Tax

### StoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique ID for the store.
- **Relationship name:** Store
- **Relationship type:** relationship
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

