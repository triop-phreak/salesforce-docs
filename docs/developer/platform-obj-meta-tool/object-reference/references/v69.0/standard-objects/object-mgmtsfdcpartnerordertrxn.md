---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e9bbcf757197c0924e20e5dcb97b6d879728966b5af3895404a7428e790a449
title: MgmtSfdcPartnerOrderTrxn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-mgmtsfdcpartnerordertrxn.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mgmtsfdcpartnerordertrxn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40009c391c581dc81d84f0c7838d96b1a2dcd2dd1408b71f8c08810ec5369815
products:
  - Salesforce Platform
---
# MgmtSfdcPartnerOrderTrxn

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyerAccountNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### BuyerAccountUuid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### BuyerBillingType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Management Sfdc Partner Order Transaction.

### OrderCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### Org62PartnerOrder

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### PartnerOrderError

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### PartnerOrderStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### PartnerOrg

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0

### PboSyncError

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### PboSyncErrorDetail

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### PboSyncLastModified

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### PboSyncStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### RevenueOwner

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### RevenueShare

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### RevenueTaxShare

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### SellerAccountNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### SfdcPartnerOrder

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0

### Transaction

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### TransactionBillingTerm

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### TransactionEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### TransactionError

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### TransactionNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### TransactionStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### TransactionStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MgmtSfdcPartnerOrderTrxnHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

