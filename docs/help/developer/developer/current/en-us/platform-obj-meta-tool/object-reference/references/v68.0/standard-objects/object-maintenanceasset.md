---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d90c04dd5b93b48303a36b33883b92d5d6c2474c7f630a31efcd7f6ab1686178
title: MaintenanceAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-maintenanceasset.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57ee7b2d9e09634286d763e5de546dfb4ff18476e31096281cc2034dd1fd2c1c
products:
  - Salesforce Platform
---
# MaintenanceAsset

Represents an asset covered by a maintenance plan in field service. Assets can be associated with multiple maintenance plans.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The asset associated with the maintenance asset.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### ContractLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Contract line item associated with the maintenance asset. This field can only list a contract line item that is associated with the asset, and whose parent service contract is associated with the parent maintenance plan.
- **Relationship name:** ContractLineItem
- **Relationship type:** relationship
- **Refers to:** [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html)

### MaintenanceAssetNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-assigned number that identifies the maintenance asset.

### MaintenancePlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Maintenance plan associated with the maintenance asset.
- **Relationship name:** MaintenancePlan
- **Relationship type:** masterdetail
- **Refers to:** [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html)

### NextSuggestedMaintenanceDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 43.0
- **Description:** The suggested date of service for the maintenance asset’s first work order (not the date the work order is created). This corresponds to the work order’s `SuggestedMaintenanceDate`. If left blank when the maintenance asset is created, this field inherits its initial value from the related maintenance plan.

This field auto-updates after each batch is generated. Its label in the user interface is Date of the first work order in the next batch.

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Work type associated with the maintenance asset. Work orders generated from the maintenance plan inherit its work type’s duration, required skills and products, and linked articles. Maintenance assets covered by the plan use the same work type, though you can update them to use a different one.
- **Relationship name:** WorkType
- **Relationship type:** relationship
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MaintenanceAssetChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [MaintenanceAssetFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MaintenanceAssetHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

