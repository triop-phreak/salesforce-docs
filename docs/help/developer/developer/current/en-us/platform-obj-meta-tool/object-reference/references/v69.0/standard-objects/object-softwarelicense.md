---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8761df83d3a8f57bb1cda6d43aeaad1b2c14e962c97c006345134ba8a0291c91
title: SoftwareLicense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-softwarelicense.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-softwarelicense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fcc05f0f0db291e2a83a80294bfaaa5bd63a2a6e607521876ce1e184788235e
products:
  - Salesforce Platform
---
# SoftwareLicense

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AnnualContractValue

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AvailableQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### BillingAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** BillingAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### BillingFrequency

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### BusinessUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** BusinessUnit
- **Relationship type:** relationship
- **Refers to:** BusinessUnit

### ComplianceState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ConsumedQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### ConsumptionLimit

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### ConsumptionLimitTimePeriod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ConsumptionUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CostCenter

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### CostPerUnit

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### DiscoverySource

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### EnterpriseLicenseAgreeScope

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ExternalIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

### IsAutoRenewalEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### IsEnterpriseLicenseAgreement

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### ItOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ItOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### LicenseKey

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### LicenseModel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### LicenseType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### LicenseUsageType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Software License.

### Note

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ProductId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### PublisherPartNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### PurchaseOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** PurchaseOrder
- **Relationship type:** relationship
- **Refers to:** PurchaseOrder

### PurchasePrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### Quantity

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### QuantityMetric

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### RenewalNoticePeriod

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### RenewalNoticePeriodUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ServiceContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ServiceContract
- **Relationship type:** relationship
- **Refers to:** [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html)

### SourceOfTruth

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SupportEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### TenantUrl

- **Type:** textarea
- **Properties:** Create, Nillable, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SoftwareLicenseHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SoftwareLicenseFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

