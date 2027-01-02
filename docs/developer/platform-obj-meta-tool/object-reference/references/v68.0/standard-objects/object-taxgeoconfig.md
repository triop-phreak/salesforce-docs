---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eea3651aee870fc64c90b97e1e98a07f1c1f427957741bba3ab18ad7186df917
title: TaxGeoConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-taxgeoconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxgeoconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aa47bddc89e546b56a8e8a6d4fe8b65bbc116a421091a42141a522b6cf08d9c
products:
  - Salesforce Platform
---
# TaxGeoConfig

Represents a tax configuration associated with a GeoCountry.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The TaxGeoConfig object is available if B2B Commerce or D2C Commerce is enabled.

## Fields

### GeoCountryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The GeoCountry associated with the TaxGeoConfig.

This field is a relationship field.
- **Relationship name:** GeoCountry
- **Relationship type:** relationship
- **Refers to:** [GeoCountry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geocountry.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the TaxGeoConfig.

### RoundingStrategyType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the tax rounding strategy associated with the TaxGeoConfig.

The default value is `Rounding Off`.
- **Possible values:**
  - **Rounding Down** — Rounding Down
  - **Rounding Off** — Rounding Off (default)
  - **Rounding Up** — Rounding Up
- **Default value:** Rounding Off

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TaxGeoConfigShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

