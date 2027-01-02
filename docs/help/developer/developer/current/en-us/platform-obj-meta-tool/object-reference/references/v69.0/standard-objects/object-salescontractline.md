---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f636283bb6d16c6454bec846a0f2fbbc3cb0f3f316e75d4f9ac88c7025a1bd9
title: SalesContractLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salescontractline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salescontractline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63d18d9cb3a88177d6289bfa4f6f49572f1ce784fd34eae43fb046dbdbc39861
products:
  - Salesforce Platform
---
# SalesContractLine

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssociatedLocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** AssociatedLocation
- **Relationship type:** relationship
- **Refers to:** [AssociatedLocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-associatedlocation.html)

### ContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Contract
- **Relationship type:** masterdetail
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### EffectiveEndDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### EffectiveStartDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### LineItemNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the SalesContractLine.

### OpportunityProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** OpportunityProduct
- **Relationship type:** relationship
- **Refers to:** [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html)

### OrderProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** OrderProduct
- **Relationship type:** relationship
- **Refers to:** [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

### OriginalLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** OriginalLineItem
- **Relationship type:** relationship
- **Refers to:** [SalesContractLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salescontractline.html)

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductCode

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### QuoteLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** QuoteLineItem
- **Relationship type:** relationship
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SupplierProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** SupplierProduct
- **Relationship type:** relationship
- **Refers to:** SupplierProduct

### TotalPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### UnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesContractLineHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SalesContractLineFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SalesContractLineChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 65.0.

