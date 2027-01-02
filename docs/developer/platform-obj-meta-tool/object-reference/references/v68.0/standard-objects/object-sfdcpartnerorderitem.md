---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 070b32408e4ec759c82a2defc8c75f621db81aa5d883070abd81d84a1f479f92
title: SfdcPartnerOrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sfdcpartnerorderitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerorderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 287b5a93fa72782b49407da7a70a50ff69f72fb6f090b47c97af401e796e4174
products:
  - Salesforce Platform
---
# SfdcPartnerOrderItem

Represents a line item within a partner order, including provisioning information and billing details from a customer's purchase, in a Partner Business Org (PBO).

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### BillingType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ChargeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### CommodityCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CustomerUnitPricePerPeriod

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### LineItemPeriodTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Derived field. The line item period total, calculated as `CustomerUnitPricePerMonth` * `Quantity`.

### LineItemTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Derived field. The line item total, calculated as `CustomerUnitPricePerMonth` * `Quantity` * `ContractTerm` on the Order object.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Auto-generated ID number for the order item.

### OrderItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** Auto-generated order item number.

### PartnerOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The associated partner order that this order item belongs to.

This field is a relationship field.
- **Relationship name:** PartnerOrder
- **Relationship type:** masterdetail
- **Refers to:** [SfdcPartnerOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerorder.html)

### PartnerProvisionProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A provisionable product included in this order item.

This field is a relationship field.
- **Relationship name:** PartnerProvisionProduct
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerProvisionProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerprovisionproduct.html)

### PartnerProvisionProductName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Derived field. The name of the Partner Provision Product from SfdcPartnerProvisionProduct object.

### PartnerPurchaseOrderNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Partner purchase order number for this order item.

### PartnerTenantId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The Salesforce org ID that purchased products from the partner.

This field is a relationship field.
- **Relationship name:** PartnerTenant
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerTenant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnertenant.html)

### PricingPeriod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### ProductType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### ProvisionedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the order item is provisioned.

### ProvisionedDateSyncStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the provisioned date sync process.

### ProvisionedProductId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Relationship name:** ProvisionedProduct
- **Relationship type:** relationship
- **Refers to:** [SfdcPartnerProvisionProduct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnerprovisionproduct.html)

### ProvisioningStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. The provisioning status of the order item.

The default value is `New`.
- **Possible values:**
  - **Error** — Error
  - **Expired** — Expired
  - **New** — New (default)
  - **Pending** — Pending
  - **Provisioned** — Provisioned
- **Default value:** New

### ProvisioningType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

### Quantity

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The number of units sold.

### ServiceDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date range when the service is active. Used to assist provisioning.

### ServiceEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ShouldSuppressProvisioning

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Unit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcPartnerOrderItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

