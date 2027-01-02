---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd4514ed86c1d8c139c3752fc34f61ce5934a16b99bf360975fa83d75a43dc68
title: LocationTrustMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-locationtrustmeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationtrustmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0da286ed5954994481e189721a674726886fb09fcdd04ed0ab6a4d94bbefe73
products:
  - Salesforce Platform
---
# LocationTrustMeasure

Represents the COVID safety protocols that your business follows. For example, enforcement of masks, social distancing, cleanliness, and capacity limits.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A brief description of the safety protocol. For example, “Employees and customers are required to wear a mask in the store.”

### IconUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A public image URL to display for the LocationTrustMeasure object.

### IsVisibleInPublic

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** If true, displays the LocationTrustMeasure object on your site. If false, hides the LocationTrustMeasure object on your site.
- **Default value:** false

### LocationExternalReference

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** An ID assigned to the LocationTrustMeasure objects for a particular location.

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique ID for the location associated with the LocationTrustMeasure.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-assigned name for the LocationTrustMeasure.

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order in which to display LocationTrustMeasure objects on your site.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the safety protocol. For example, Enforcement of Masks.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LocationTrustMeasureOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

