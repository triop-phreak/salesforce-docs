---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b52bd481cef44e71aa31a7b638a7876f1fb9ee4f93a0c3219dd2783fcfeaea70
title: GroupCensusMemberPlanChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-groupcensusmemberplanchangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-groupcensusmemberplanchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69c055dc58aeddc50c81f189eb72057e7a9143326705a1629259d59a85c1218b
products:
  - Salesforce Platform
---
# GroupCensusMemberPlanChangeEvent

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### ChangeEventHeader

- **Type:** complexvalue

### ContractGroupPlanId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** ContractGroupPlanId
- **Relationship type:** relationship
- **Refers to:** ContractGroupPlan

### EnrollmentStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist
- **Introduced:** API version 59.0

### EventAction

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### GroupCensusMemberId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** GroupCensusMemberId
- **Relationship type:** relationship
- **Refers to:** GroupCensusMember

### IsOptional

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 68.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Nillable
- **Description:** The name of the GroupCensusMemberPlanChangeEvent.

### OverrideTypeStatus

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 68.0

### ProductCategoryId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** ProductCategoryId
- **Relationship type:** relationship
- **Refers to:** [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### QuoteLineItemId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 68.0
- **Relationship name:** QuoteLineItemId
- **Relationship type:** relationship
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

### ReplayId

- **Type:** string
- **Properties:** Nillable

### StandardFeeAmount

- **Type:** currency
- **Properties:** Nillable
- **Introduced:** API version 68.0

### StandardPremiumAmount

- **Type:** currency
- **Properties:** Nillable
- **Introduced:** API version 68.0

### StandardTaxAmount

- **Type:** currency
- **Properties:** Nillable
- **Introduced:** API version 68.0

