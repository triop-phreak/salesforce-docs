---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2832ef99db98b80e8cfa41a16182518970ba6218977b39645fab4df26d9183c3
title: GeoCountry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-geocountry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geocountry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dd3eaf9e663bfc1599cb54c6bbe17d99c9fc163802ef9ecfbc6806feb62bf0e
products:
  - Salesforce Platform
---
# GeoCountry

Represents a country.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The GeoCountry object is available if B2B Commerce or D2C Commerce is enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A brief description of this record.

### IsoCode

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** Two-letter ISO code of the country as defined in the org’s State-Country picklist. This field is unique within your organization

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the country that corresponds with the ISO code.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [GeoCountryOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [GeoCountryShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

