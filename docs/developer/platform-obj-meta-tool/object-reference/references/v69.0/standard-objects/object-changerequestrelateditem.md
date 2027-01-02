---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5080924b7b7afefe872af8c7ddfb9f55d7b14e9939d921b36405bdf9b5d2e749
title: ChangeRequestRelatedItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-changerequestrelateditem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequestrelateditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f17e30308f20fc5a62c7f2a285fe51481294b0e2192d2d71f36b3486017f8c4
products:
  - Salesforce Platform
---

# ChangeRequestRelatedItem

Represents a junction object that relates a ChangeRequest to an Asset.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Asset ID that’s linked to the ChangeRequest.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### ChangeRequestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ChangeRequest ID that’s linked to the Asset.

This field is a relationship field.
- **Relationship name:** ChangeRequest
- **Relationship type:** masterdetail
- **Refers to:** [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html)

### Comment

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the change request as it relates to the item.

### ImpactLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The related item's impact on the change request.

The default value is `High`.
- **Possible values:**
  - **High** — High (default)
  - **Low** — Low
  - **Medium** — Medium
- **Default value:** High

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated ID of the item that's related to the change request.

### RelationshipType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Shows how the ChangeRequest and Asset records relate to each other.

The default value is `Broke Item`.
- **Possible values:**
  - **Broke Item** — Broke Item (default)
  - **Fixed Item** — Fixed Item
- **Default value:** Broke Item

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ChangeRequestRelatedItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ChangeRequestRelatedItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ChangeRequestRelatedItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

