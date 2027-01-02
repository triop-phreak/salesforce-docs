---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6baa7af923fa3ddf8b9d8729c01c77107dae1ade957d7676c7ad112ab63bceb6
title: WorkOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a282980b0575e5cce2948cd27e603bdb5acc30fb2018151ce3b939d28a5293d
products:
  - Salesforce Platform
---
# WorkOrderLineItem

Represents a subtask on a work order in field service.

## Version

Introduced in API version 36.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Work orders or Field Service must be enabled.

## Fields

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Introduced:** API version 38.0
- **Description:** The compound form of the address where the line item is completed.

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The asset associated with the work order line item. The asset is not automatically inherited from the parent work order.

This is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AssetWarrantyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** The asset warranty term associated with the work order line item. This field is available in API version 50.0 and above.
- **Relationship name:** AssetWarranty
- **Relationship type:** relationship
- **Refers to:** [AssetWarranty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html)

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city where the line item is completed. Maximum length is 40 characters.

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country where the line item is completed. Maximum length is 80 characters.

### CountryCode

- **Type:** string
- **Properties:** Create, Nillable, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the work order line item. Try to describe the steps needed to mark the line item Completed.

### Discount

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percent discount to apply to the line item. You can enter a number with or without the percent symbol, and you can use up to two decimal places.

### Duration

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The estimated time required to complete the line item. Specify the duration unit in the `Duration Type` field. If the `Duration` field on a Work Order is null, it adopts the duration value from the Work Type object when the work type is updated or inserted.

  **note:** Work order duration and work order line item duration are independent of each other. If you want work order duration to automatically show the sum of the work order line items’ duration, replace the Duration field on work orders with a custom roll-up summary field.

### DurationInMinutes

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The estimated duration in minutes. For internal use only.

### DurationSource

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 49.0

### DurationType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The unit of the duration: Minutes or Hours.

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date on which the line item is completed. This field is blank unless you set up an Apex trigger or quick action to populate it. For example, you can create a quick action that sets the EndDate to 365 days after the StartDate.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. Usually provided by a geocoding service based on the address’s latitude and longitude coordinates.
- **Possible values:**
  - **Address** — Address
  - **Block** — Block
  - **City** — City
  - **County** — County
  - **ExtendedZip** — ExtendedZip
  - **NearAddress** — NearAddress
  - **Neighborhood** — Neighborhood
  - **State** — State
  - **Street** — Street
  - **Unknown** — Unknown
  - **Zip** — Zip

  **note:** This field is available in the API only.

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 38.0
- **Description:** Indicates whether the line item has been closed. Changing the line item’s status to `Closed` causes this checkbox to be selected in the user interface (sets `IsClosed` to `true`).
- **Default value:** false

  **tip:** Use this field to report on closed versus open work order line items.

### IsGeneratedFromMaintenancePlan

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 45.0
- **Description:** Identifies whether the work order line item is generated from a maintenance plan.
- **Default value:** false

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of the address where the line item is completed. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

  **note:** This field is available in the API only.

### LineItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number that identifies the work order line item. Each work order’s line items start at 1.

### ListPrice

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The price of the line item (product) as listed in its corresponding price book entry. If a price book entry isn’t specified, the list price defaults to zero.

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** A location associated with the work order line item. For example, a work site.

This is a relationship field.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of the address where the line item is completed. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

  **note:** This field is available in the API only.

### MaintenancePlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The maintenance plan associated with the work order line item.
- **Relationship name:** MaintenancePlan
- **Relationship type:** relationship
- **Refers to:** [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html)

### MaintenanceWorkRuleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** ID of the maintenance work rule that generated this line item. This field is available in API version 50.0 and above.
- **Relationship name:** MaintenanceWorkRule
- **Relationship type:** relationship
- **Refers to:** [MaintenanceWorkRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceworkrule.html)

### MinimumCrewSize

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** The minimum crew size allowed for a crew assigned to the line item.

If you’re not using the Field Service managed package, this field serves as a suggestion rather than a rule. If you are using the managed package, the scheduling optimizer counts the number of service crew members on a service crew to determine whether it fits a work order line item’s minimum crew size requirement.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order associated with the line item. For example, you may need to order replacement parts before you can complete the line item.

This is a relationship field.
- **Relationship name:** Order
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### ParentWorkOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The line item’s parent work order line item, if it has one.

This is a relationship field.
- **Relationship name:** ParentWorkOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

  **tip:** Create a custom report to view a line item’s child line items.

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code where the line item is completed. Maximum length is 20 characters.

### PricebookEntryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The price book entry (product) associated with the line item. The label in the user interface is `Product`. This field’s lookup search only returns products that are included in the work order’s price book.

This is a relationship field.
- **Relationship name:** PricebookEntry
- **Relationship type:** relationship
- **Refers to:** [PricebookEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentry.html)

### Priority

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** The priority of the line item. The picklist includes the following values, which can be customized:
- **Possible values:**
  - **Low** — Low
  - **Medium** — Medium
  - **High** — High
  - **Critical** — Critical

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** (Read only) The product associated with the price book entry. This field is not available in the user interface. For best results, use the `PricebookEntryId` field in any custom code or layouts.

This is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductServiceCampaignId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The product service campaign associated with the work order line item.
- **Relationship name:** ProductServiceCampaign
- **Relationship type:** relationship
- **Refers to:** [ProductServiceCampaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaign.html)

### ProductServiceCampaignItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The product service campaign item associated with the work order line item.
- **Relationship name:** ProductServiceCampaignItem
- **Relationship type:** relationship
- **Refers to:** [ProductServiceCampaignItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitem.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Number of units of the line item included in the associated work order.

### RecommendedCrewSize

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** The recommended number of people on the service crew assigned to the line item. For example, you might have a Minimum Crew Size of 2 and a Recommended Crew Size of 3.

### ReturnOrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The return order associated with the work order line item.
- **Relationship name:** ReturnOrder
- **Relationship type:** relationship
- **Refers to:** [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### ReturnOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** The return order line item associated with the work order line item.
- **Relationship name:** ReturnOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html)

### RootWorkOrderLineItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** (Read only) The top-level line item in a work order line item hierarchy. Depending on where a line item lies in the hierarchy, its root could be the same as its parent.

This is a relationship field.
- **Relationship name:** RootWorkOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

  **note:** View a line item’s child line items in the Child Work Order Line Items related list.

### SchedulingPriority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### ServiceAppointmentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** The number of service appointments on the work order line item.

### ServiceDocumentTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The template ID which sets the template for each service document for the Document Builder feature.

### ServiceReportTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** The service report template that the line item uses. If you don’t specify a service report template on a work order line item, it uses the service report template listed on its work type. If the work type doesn’t list a template or no work type is specified, the line item uses the default service report template.
- **Relationship name:** ServiceReportTemplate
- **Relationship type:** relationship
- **Refers to:** [ServiceReportLayout](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicereportlayout.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The service territory where the line item is completed.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date on which the line item goes into effect. This field is blank unless you set up an Apex trigger or quick action to populate it. For example, you can create a quick action that sets the StartDate to the date when the Status changes to In Progress.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state where the line item is completed. Maximum length is 80 characters.

### StateCode

- **Type:** string
- **Properties:** Create, Nillable, Update

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the line item. The picklist includes the following values, which can be customized:
- **Possible values:**
  - **New** — New — Line item was created, but there hasn’t yet been any activity.
  - **In Progress** — In Progress — Work has begun.
  - **On Hold** — On Hold — Work is paused.
  - **Completed** — Completed — Work is complete.
  - **Cannot Complete** — Cannot Complete — Work could not be completed.
  - **Closed** — Closed — All work and associated activity is complete.
  - **Canceled** — Canceled — Work is canceled, typically before any work began.

### StatusCategory

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 38.0
- **Description:** The category that each `Status` value falls into. The `Status Category` field has eight default values: seven values which are identical to the default `Status` values, and a `None` value for statuses without a status category.

If you create custom `Status` values, you must indicate which category it belongs to. For example, if you create a `Waiting for Response` value, you may decide that it belongs in the `On Hold` category. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street number and name where the line item is completed.

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** A word or phrase describing the line item.

### Subtotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** (Read only) The line item’s unit price multiplied by the quantity.

### SuggestedMaintenanceDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Date when maintenance work is planned.

### TotalPrice

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Read only. The line item’s subtotal with discounts applied.

### UnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Initially, the unit price for a work order line item is the line item’s list price from the price book, but you can change it.

### WorkOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The line item’s parent work order. Because work order line items must be associated with a work order, this is a required field.

This is a relationship field.
- **Relationship name:** WorkOrder
- **Relationship type:** masterdetail
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The work type associated with the line item. When a work type is selected, the line item automatically inherits the work type’s `Duration`, `Duration Type`, and required skills. If the `Duration` field for the work type is null, enter the duration value.

This is a relationship field.
- **Relationship name:** WorkType
- **Relationship type:** relationship
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Usage

A work order line item is a child record of a work order. It represents a specific subtask on a work order.

For example, suppose a customer purchased a truck from you. The truck is represented as an asset in your Salesforce org. After some time, the truck needs both headlight bulbs replaced. Here’s one way that you can use work orders and work order line items to track the repair.

1. Create a work order named “Replace Headlight Bulbs” from the asset record detail page.
2. Add three work order line items to the work order: “Replace Left Headlight Bulb,” “Replace Right Headlight Bulb,” and “Test Headlights.”
3. Assign the work order to a technician via a queue.
4. As the technician completes each line item, he or she marks the item `Completed`.
5. When all the line items are complete, the technician marks the work order `Completed`.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkOrderLineItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [WorkOrderLineItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkOrderLineItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitemhistory.md)

