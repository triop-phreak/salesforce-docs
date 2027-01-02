---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89a7bd428738de18cae8525b8672da897e747ededa25d83725e6e7fbfad4f6e5
title: DatedConversionRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datedconversionrate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datedconversionrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d062a625398267f2a5819946b3cda43a24c568f940b099c4b3f47846d80402d
products:
  - Salesforce Platform
---
# DatedConversionRate

Represents the dated exchange rates used by an organization for which the multicurrency and the effective dated currency features are enabled.

## Version

Introduced in API version 9.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### ConversionRate

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. Conversion rate of this currency type against the corporate currency.

### IsoCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. ISO code of the currency. Must be one of the valid alphabetic, three-letter currency ISO codes defined by the ISO 4217 standard, such as `USD`, `GBP`, or `JPY`. Must be unique within your organization. Label is **Currency ISO Code**. The `CUC` (Cuban Convertible Peso) picklist value is not available in API version 65.0 and later. Existing `DatedConversionRate` records for `CUC` are no longer supported.

### NextStartDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Read only. The date on which the next effective dated exchange rate will start. Effectively the day after the end date for this exchange rate.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort
- **Description:** The date on which the effective dated exchange rate starts. The timestamp is determined by the base calendar of the API.

## Usage

This object is for multicurrency organizations with advanced currency management enabled. Use this object to define the exchange rates your organization uses for a date range. This object is not available in single-currency organizations, nor is it available if the organization does not have advanced currency management enabled.

