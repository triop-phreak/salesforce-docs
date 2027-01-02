---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0d4c4cbbc7be89bfa4306932e0bec53f6f34c8c9a0637614bab41e3d5f38a59
title: IncidentRelatedItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-incidentrelateditem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incidentrelateditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6424a2e7d6ff23c36757277b98d64248c6e7cf35b1ba2941152894c6b0da60e
products:
  - Salesforce Platform
---
# IncidentRelatedItem

Represents a junction object that relates an Incident to an Asset or Product.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The Asset ID that's linked to the Incident.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Comment

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the incident as it relates to the item.

### ImpactLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The related item’s impact on the incident.

The default value is `High`.
- **Possible values:**
  - **High** — High (default)
  - **Low** — Low
  - **Medium** — Medium
- **Default value:** High

### ImpactType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Possible values:**
  - **Business-Blocking** — Business-Blocking (default)
  - **Not Business-Blocking** — Not Business-Blocking
  - **Partially Business-Blocking** — Partially Business-Blocking
- **Default value:** Business-Blocking

### IncidentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Incident ID that's linked to the Asset.

This field is a relationship field.
- **Relationship name:** Incident
- **Relationship type:** masterdetail
- **Refers to:** [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated ID of the incident-related item.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The product (Product2) ID that's linked to the Incident..

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [IncidentRelatedItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [IncidentRelatedItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [IncidentRelatedItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

