---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e21a5c620a47a174a1b148260b1bdeb0c5ae8adf4d0552ca0e8720d298b166d
title: WarrantyTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-warrantyterm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-warrantyterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1eea1b7993fdf9e03b112bc0afc4878e2ae3710e70638dee621f187fbbe287b
products:
  - Salesforce Platform
---
# WarrantyTerm

Represents warranty terms defining the labor, parts, and expenses covered, along with any exchange options, provided to rectify issues with products.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A code or other identifier associated with this warranty term.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the warranty term.

### EffectiveStartDate

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Date on which the warranty term became available for use.
- **Possible values:**
  - **InstallDate** — InstallDate
  - **ManufactureDate** — ManufactureDate
  - **PurchaseDate** — PurchaseDate

### ExchangeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of exchange offered.
- **Possible values:**
  - **AdvanceExchange** — AdvanceExchange
  - **Loaner** — Loaner
  - **ReturnExchange** — ReturnExchange

### Exclusions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of any exclusions.

### ExpensesCovered

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of expenses covered.

### ExpensesCoveredDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The duration for which expenses are covered.

### ExpensesCoveredUnitOfTime

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The unit in which expenses covered duration is measured.
- **Possible values:**
  - **Days** — Days
  - **Months** — Months
  - **Weeks** — Weeks
  - **Years** — Years

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Defines whether the warranty term is active.
- **Default value:** false

### IsTransferable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Defines whether the warranty can be transferred to a new owner.
- **Default value:** false

### LaborCovered

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of labor covered.

### LaborCoveredDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The duration for which labor is covered.

### LaborCoveredUnitOfTime

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The unit in which labor covered duration is measured.
- **Possible values:**
  - **Days** — Days
  - **Months** — Months
  - **Weeks** — Weeks
  - **Years** — Years

### PartsCovered

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of parts covered.

### PartsCoveredDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The duration for which parts are covered.

### PartsCoveredUnitOfTime

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The unit in which parts covered duration is measured.
- **Possible values:**
  - **Days** — Days
  - **Months** — Months
  - **Weeks** — Weeks
  - **Years** — Years

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the price book item associated with this warranty term.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### WarrantyDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The duration of the warranty offered by this term.

### WarrantyTermName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the warranty term.

### WarrantyType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The type of warranty.
- **Possible values:**
  - **Repair** — Repair
  - **Standard** — Standard
  - **Supplier** — Supplier

### WarrantyUnitOfTime

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The unit in which the warranty duration is measured.
- **Possible values:**
  - **Days** — Days
  - **Months** — Months
  - **Weeks** — Weeks
  - **Years** — Years

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WarrantyTermChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

