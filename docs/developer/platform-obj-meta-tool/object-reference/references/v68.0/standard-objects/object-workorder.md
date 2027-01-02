---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61652c1f2799ddb8dc41eb6844f033cb847b4baabb57ef15f1df9f648c4c042f
title: WorkOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workorder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 345d9cacfceb6e21602a18c0fb3d76dffae4ea8c7217efbe0bc371cf1fbcef90
products:
  - Salesforce Platform
---
# WorkOrder

Represents field service work to be performed for a customer.

## Version

Introduced in API version 36.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Work orders or Field Service must be enabled.
- The following fields can’t be edited, regardless of your field-level security settings:
  - Discount
  - GrandTotal
  - IsGeneratedFromMaintenancePlan
  - RootWorkOrderId

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The account associated with the work order.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the address where the work order is completed.

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The asset associated with the work order.

This is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AssetWarrantyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** The asset warranty term associated with the work order. This field is available in API version 50.0 and above.
- **Relationship name:** AssetWarranty
- **Relationship type:** relationship
- **Refers to:** [AssetWarranty](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html)

### BusinessHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The business hours associated with the work order.

This is a relationship field.
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### CaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The case associated with the work order.

This is a relationship field.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city where the work order is completed. Maximum length is 40 characters.

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The contact associated with the work order.

This is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country where the work order is completed. Maximum length is 80 characters.

### CountryCode

- **Type:** string
- **Properties:** Create, Nillable, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the work order. Try to include the steps needed to change the work order’s status to Completed.

### Discount

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** Read only. The weighted average of the discounts on all line items in the work order. It can be any positive number up to 100.

### Duration

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The estimated time required to complete the work order. Specify the duration unit in the `Duration Type` field. If the `Duration` field on a Work Order is null, it adopts the duration value from the Work Type object when the work type is updated or inserted.

Work order duration and work order line item duration are independent of each other. If you want work order duration to automatically show the sum of the work order line items’ duration, replace the Duration field on work orders with a custom roll-up summary field.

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
- **Description:** The date when the work order is completed. This field is blank unless you set up an Apex trigger or quick action to populate it. For example, you can create a quick action that sets the `EndDate` to 365 days after the `StartDate`.

### EntitlementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The entitlement associated with the work order.
- **Relationship name:** Entitlement
- **Relationship type:** relationship
- **Refers to:** [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html)

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of the geocode for the address. See Compound Field Considerations and Limitations for details on geolocation compound fields.

### GrandTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Read only. The total price of the work order with tax added.

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 37.0
- **Description:** Indicates whether the work order is closed (`true`) or open (`false`).
- **Default value:** false

### IsGeneratedFromMaintenancePlan

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 43.0
- **Description:** (Read Only) Indicates that the work order was generated from a maintenance plan (`true`), rather than manually created (`false`).
- **Default value:** false

### IsStopped

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 37.0
- **Description:** Indicates whether a milestone is paused (`true`) or counting down (`false`). This field is available only if **Enable stopped time and actual elapsed time** is selected on the Entitlement Settings page.
- **Default value:** false

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with Longitude to specify the precise geolocation of the address where the work order is completed. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

### LineItemCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of work order line items in the work order. Its label in the user interface is `Line Items`.

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 39.0
- **Description:** The location associated with the work order. For example, a work site.

This is a relationship field.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with Latitude to specify the precise geolocation of the address where the work order is completed. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

### MaintenancePlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 40.0
- **Description:** The maintenance plan associated with the work order. When the work order is auto-generated from a maintenance plan, this field automatically lists the related plan.
- **Relationship name:** MaintenancePlan
- **Relationship type:** relationship
- **Refers to:** [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html)

### MaintenanceWorkRuleId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** ID of the maintenance work rule that generated this work order. This field is available in API version 50.0 and above.
- **Relationship name:** MaintenanceWorkRule
- **Relationship type:** relationship
- **Refers to:** [MaintenanceWorkRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceworkrule.html)

### MilestoneStatus

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** Indicates the status of a milestone. This field is visible if an entitlement process is applied to a work order.

### MinimumCrewSize

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** The minimum crew size allowed for a crew assigned to the work order.

If you’re not using the Field Service managed package, this field serves as a suggestion rather than a rule. If you are using the managed package, the scheduling optimizer counts the number of service crew members on a service crew to determine whether it fits a work order’s minimum crew size requirement.

### ParentWorkOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The work order’s parent work order, if it has one. Create a custom report to view a work order’s child work orders.

This is a relationship field.
- **Relationship name:** ParentWorkOrder
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### PostWorkSummary

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 61.0

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code where the work order is completed. Maximum length is 20 characters.

### PreWorkBriefPromptTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The price book associated with the work order. Adding a price book to the work order lets you assign different price book entries to the work order’s line items. This is only available if Product2 is enabled.

This is a relationship field.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### Priority

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The priority of the work order. The picklist includes the following values, which can be customized:
- **Possible values:**
  - **Low** — Low
  - **Medium** — Medium
  - **High** — High
  - **Critical** — Critical

### ProductServiceCampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The product service campaign associated with the work order.
- **Relationship name:** ProductServiceCampaign
- **Relationship type:** relationship
- **Refers to:** [ProductServiceCampaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaign.html)

### ProductServiceCampaignItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The product service campaign item associated with the work order.
- **Relationship name:** ProductServiceCampaignItem
- **Relationship type:** relationship
- **Refers to:** [ProductServiceCampaignItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitem.html)

### RecommendedCrewSize

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** The recommended number of people on the service crew assigned to the work order. For example, you might have a Minimum Crew Size of 2 and a Recommended Crew Size of 3.

### ReturnOrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The return order associated with the work order.
- **Relationship name:** ReturnOrder
- **Relationship type:** relationship
- **Refers to:** [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html)

### ReturnOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** The return order line item associated with the work order.
- **Relationship name:** ReturnOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html)

### RootWorkOrderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** (Read only) The top-level work order in a work order hierarchy. Depending on where a work order lies in the hierarchy, its root could be the same as its parent. View a work order’s child work order in the Child Work Orders related list.

This is a relationship field.
- **Relationship name:** RootWorkOrder
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### SchedulingPriority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### ServiceAppointmentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 39.0
- **Description:** The number of service appointments on the work order.

### ServiceContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The service contract associated with the work order.
- **Relationship name:** ServiceContract
- **Relationship type:** relationship
- **Refers to:** [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html)

### ServiceDocumentTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The template ID which sets the template for each service document for the Document Builder feature.

### ServiceReportLanguage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 44.0
- **Description:** The language used for all service reports and service report previews created for the work order, its service appointments, and its work order line items and their service appointments. If the field is blank, service reports are generated in the default language in Salesforce of the person creating the report.

To appear as an option in the ServiceReportLanguage field, a language must be set up in Translation Workbench or be one of Salesforce’s 18 [fully supported languages](https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm&type=5). Rich text fields and service report section names aren’t translated.

### ServiceReportTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 41.0
- **Description:** The service report template that the work order uses. If you don’t specify a service report template on a work order, it uses the service report template listed on its work type. If the work type doesn’t list a template or no work type is specified, the work order uses the default service report template.
- **Relationship name:** ServiceReportTemplate
- **Relationship type:** relationship
- **Refers to:** [ServiceReportLayout](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicereportlayout.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The service territory where the work order is taking place.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### SlaExitDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** The time that the work order exits the entitlement process.

### SlaStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The time that the work order enters the entitlement process. You can update or reset the time if you have “Edit” permission on work orders.

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the work order goes into effect. This field is blank unless you set up an Apex trigger or quick action to populate it. For example, you can create a quick action that sets the StartDate to the date when the Status changes to In Progress.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state where the work order is completed. Maximum length is 80 characters.

### StateCode

- **Type:** string
- **Properties:** Create, Nillable, Update

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the work order. The picklist includes the following values, which can be customized: Changing a work order’s status does not affect the status of its work order line items or associated service appointments.
- **Possible values:**
  - **New** — New — Work order was created, but there hasn’t yet been any activity.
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

### StopStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** Indicates when the milestone was paused. The label in the user interface is `Stopped Since`.

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street number and name where the work order is completed.

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The subject of the work order. Try to describe the nature and purpose of the job to be completed. For example, “Annual On-Site Well Maintenance.” Maximum length is 255 characters.

### Subtotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Read only. The total of the work order line items’ subtotals before discounts and taxes are applied.

### SuggestedMaintenanceDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 40.0
- **Description:** The suggested date that the work order is completed. When the work order is auto-generated from a maintenance plan, this field is automatically populated based on the maintenance plan’s settings.

### Tax

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The total tax on the work order. You can enter a number with or without the currency symbol and use up to two decimal places. For example, in a work order whose total price is $100, enter $10 to apply a 10% tax.

### TotalPrice

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Read only. The total of the work order line items’ prices. This value has discounts applied but not tax.

### VisitingHoursId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** VisitingHours
- **Relationship type:** relationship
- **Refers to:** [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html)

### WorkOrderNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An eight-digit, auto-generated number that identifies the work order.

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The work type associated with the work order. When a work type is selected, the work order automatically inherits the work type’s `Duration`, `Duration Type`, and required skills. If the `Duration` field for the work type is null, enter the duration value.

This is a relationship field.
- **Relationship name:** WorkType
- **Relationship type:** relationship
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkOrderChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [WorkOrderFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkOrderHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderhistory.md)

- [WorkOrderOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkOrderShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workordershare.md)

