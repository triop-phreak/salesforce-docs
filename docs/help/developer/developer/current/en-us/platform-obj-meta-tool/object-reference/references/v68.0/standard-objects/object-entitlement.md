---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f12535806e8e536d769ee5f865685bc7658b5c0dd3ff47a27cc6216550bd9fa6
title: Entitlement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-entitlement.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c722699296bc1a15d16076a872ebf3c6e8dbd089a767f9310b6268ff7e130533
products:
  - Salesforce Platform
---
# Entitlement

Represents the customer support an account or contact is eligible to receive. This object is available in API version 18.0 and later. Entitlements may be based on an asset, product, or service contract.

## Version

Introduced in API version 18.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the Account associated with the entitlement.
- **Relationship name:** Account
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. ID of the Asset associated with the entitlement.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AssetWarrantyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** The identifier of the asset warranty record. Must be a valid asset warranty ID. AssetWarranty is available only with Field Service.
- **Relationship name:** AssetWarranty
- **Relationship type:** relationship
- **Refers to:** [AssetWarranty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html)

### BusinessHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. ID of the BusinessHours associated with the entitlement.
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### CasesPerEntitlement

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of cases the entitlement supports.

This field is only available if `IsPerIncident` is `true`.

### ContractLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the ContractLineItem associated with the entitlement.
- **Relationship name:** ContractLineItem
- **Relationship type:** relationship
- **Refers to:** [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html)

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The last day the entitlement is in effect.

### IsPerIncident

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the entitlement is limited to supporting a specific number of cases (`true`) or not (`false`).
- **Default value:** false

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** ID of the Location associated with the entitlement.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of the entitlement.

### RemainingCases

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of cases the entitlement can support. This field decreases in value by one each time a case is created with the entitlement.

This field is only available if `IsPerIncident` is selected.

### RemainingWorkOrders

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The number of agreed work orders remaining to be created.

### ServiceContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. ID of the ServiceContract associated with the entitlement.
- **Relationship name:** ServiceContract
- **Relationship type:** relationship
- **Refers to:** [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html)

### SlaProcessId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 19.0
- **Description:** ID of the SlaProcess associated with the entitlement. This field is available in version 19.0 and later.
- **Relationship name:** SlaProcess
- **Relationship type:** relationship
- **Refers to:** [SlaProcess](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-slaprocess.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The first date the entitlement is in effect.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the entitlement, such as `Expired`.

### SvcApptBookingWindowsId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The operating hours that the entitlement’s work orders should respect. The label in the user interface is `Operating Hours`. Available only if Field Service is enabled.
- **Relationship name:** SvcApptBookingWindows
- **Relationship type:** relationship
- **Refers to:** [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of entitlement, such as Web or phone support.

### WorkOrdersPerEntitlement

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** Total number of work orders available for this entitlement.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EntitlementChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [EntitlementFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 23.0.

- [EntitlementHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

