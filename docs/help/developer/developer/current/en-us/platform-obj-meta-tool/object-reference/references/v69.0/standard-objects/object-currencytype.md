---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e257b163e69020cfd1e97677385657a8bf7fa6c09dd87b23e7a68b4d893d7a83
title: CurrencyType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-currencytype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-currencytype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 164dbc8cb9cd6d96c97e5156c51f24cd55e72ae63d99dc61610d1870f12451b3
products:
  - Salesforce Platform
---

# CurrencyType

Represents the currencies used by an organization for which the multicurrency feature is enabled.

## Supported Calls

`create()`, `describeSObjects()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- - This object is not available in single-currency organizations.
- You need the “Customize Application” permission to edit this object.
- Your client application can't delete this object.

## Fields

### ConversionRate

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. Conversion rate of this currency type against the corporate currency.

### DecimalPlaces

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. For this currency, specifies the number of digits to the right of the decimal point, such as zero (`0`) for JPY or `2` for USD.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this currency type is active (`true`) or not (`false`). Inactive currency types do not appear in picklists in the user interface. Label is **Active**. This field defaults to `false` if no value is provided when updating or inserting a record.
- **Default value:** false

### IsCorporate

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this currency type is the corporate currency (`true`) or not (`false`). Label is **Corporate Currency**. All other currency conversion rates are applied against this corporate currency. If a currency is already defined as the corporate currency in the user interface, it can't be unset. When a non-corporate currency is set to a corporate currency, the system reconfigures all conversion rates based on the new corporate currency.
- **Default value:** false

### IsoCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. ISO code of the currency. Must be one of the valid alphabetic, three-letter currency ISO codes defined by the ISO 4217 standard, such as `USD`, `GBP`, or `JPY`. Must be unique within your organization. Label is **Currency ISO Code**. The `CUC` (Cuban Convertible Peso) picklist value is not available in API version 65.0 and later.

## Usage

This object is for multicurrency organizations only. Use this object to define the currencies your organization uses.

When updating an existing record, make sure to provide values for all fields to avoid undesired changes to the CurrencyType. For example, if a value for `IsActive` is not provided, the default (`false`) is used, which could result in a currently active CurrencyType becoming inactive.

