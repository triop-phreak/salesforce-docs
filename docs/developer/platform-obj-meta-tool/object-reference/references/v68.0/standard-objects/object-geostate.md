---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b1d65d1ae78402040669e06578baeab54b9afecb26615d9f092e6e63345be90
title: GeoState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-geostate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geostate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22ed42e5f4b0ecd98d1aa9a8286a9ceeb8fc55acbb18df0b6a361299b9d515f3
products:
  - Salesforce Platform
---
# GeoState

Represents a state.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The GeoState object is available if B2B Commerce or D2C Commerce is enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A brief description of this record.

### GeoCountryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the GeoCountry associated with this GeoState.

This field is a relationship field.
- **Relationship name:** GeoCountry
- **Relationship type:** masterdetail
- **Refers to:** [GeoCountry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geocountry.html)

### IsoCode

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Two-letter ISO code of the state as defined in the org’s State-Country picklist. This field is unique within your organization

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the state that corresponds with the ISO code.

