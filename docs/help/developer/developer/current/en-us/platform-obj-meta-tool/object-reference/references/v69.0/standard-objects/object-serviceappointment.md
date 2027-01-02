---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dc92150da007a61e9117001c8d49a2fdddbf2c1f7adb4d1e7dce2d14d5934b5
title: ServiceAppointment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-serviceappointment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f74f52037644c1e147b22056f9183e6b2172fd79aed118c98b3273c93552abd1
products:
  - Salesforce Platform
---
# ServiceAppointment

Represents an appointment to complete work for a customer in Field Service, Lightning Scheduler,Intelligent Appointment Management, and Virtual Care.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Read only) The account associated with the appointment. If the parent record is a work order or work order line item, this field’s value is inherited from the parent. Otherwise, it remains blank.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ActualDuration

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The number of minutes that it took the resource to complete the appointment after arriving at the address. When values are first added to the` Actual Start` and `Actual End` fields, the `Actual Duration` is automatically populated to list the difference between the `Actual Start` and `Actual End`. If the `Actual Start` and `Actual End` fields are subsequently updated, the `Actual Duration` field doesn’t re-update, but you can manually update it.

### ActualEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The actual date and time the appointment ended.

### ActualStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The actual date and time the appointment started.

### Address

- **Type:** address
- **Properties:** Filter
- **Description:** The address where the appointment is taking place. The address is inherited from the parent record if the parent record is a work order or work order line item.

### AgxFlowDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** AgxFlowDefinition
- **Relationship type:** relationship
- **Refers to:** [FlowOrchestration](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-floworchestration.html)

### AppointmentCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Relationship name:** AppointmentCategory
- **Relationship type:** relationship
- **Refers to:** AppointmentCategory

### AppointmentGrade

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### AppointmentInvitationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Relationship name:** AppointmentInvitation
- **Relationship type:** relationship
- **Refers to:** AppointmentInvitation

### AppointmentMode

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0

### AppointmentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-assigned number that identifies the appointment.

### ApptBookingInfoUrl

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 52.0

### ArrivalWindowEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The end of the window of time in which the technician is scheduled to arrive at the site. This window is typically larger than the Scheduled Start and End window to allow time for delays and scheduling changes. You may choose to share the Arrival Window Start and End with the customer, but keep the Scheduled Start and End internal-only.

### ArrivalWindowStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The beginning of the window of time in which the technician is scheduled to arrive at the site. This window is typically larger than the Scheduled Start and End window to allow time for delays and scheduling changes. You may choose to share the Arrival Window Start and End with the customer, but keep the Scheduled Start and End internal-only.

### AttendeeCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 60.0

### AttendeeLimit

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 60.0
- **Default value:** 0

### BundlePolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Reference to the bundle policy associated with this service appointment.

This is a relationship field.
- **Relationship name:** BundlePolicy
- **Relationship type:** relationship
- **Refers to:** [ApptBundlePolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apptbundlepolicy.html)

### CancellationReason

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0

### CheckedInTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 60.0

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city where the appointment is completed. Maximum length is 40 characters.

### Comments

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The contact associated with the parent record. If needed, you can manually update the service appointment contact.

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

### CustomerReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** CustomerReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** FtestMain, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the appointment.

### DisplayColor

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### DisplayIcon

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 68.0

### DisplayLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### DisplayLabelDetail

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### DueDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date by which the appointment must be completed. Earliest Start Permitted and Due Date typically reflect terms in the customer’s service-level agreement.

### Duration

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The estimated length of the appointment. If the parent record is work order or work order line item, the appointment inherits its parent’s duration, but it can be manually updated. The duration is in minutes or hours based on the value selected in the `Duration Type` field.

### DurationInMinutes

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 38.0

### DurationType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The unit of the Duration: Minutes or Hours.

### EarliestStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date after which the appointment must be completed. Earliest Start Permitted and Due Date typically reflect terms in the customer’s service-level agreement.

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0

### EngagementChannelTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Relationship name:** EngagementChannelType
- **Relationship type:** relationship
- **Refers to:** [EngagementChannelType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-engagementchanneltype.html)

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. Usually provided by a geocoding service based on the address’s latitude and longitude coordinates. This field is available in the API only.

### GroupAppointmentAccessType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 61.0

### InJeopardyReason

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0

### IsAnonymousBooking

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Indicates whether a service resource was automatically assigned to the appointment. The default value is false.
- **Default value:** false

### IsBundle

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates if this service appointment is a bundle service appointment. The default value is false.
- **Default value:** false

### IsBundleMember

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates if this service appointment is a bundle member service appointment. The default value is false.
- **Default value:** false

### IsEmergency

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### IsInJeopardy

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### IsManuallyBundled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Indicates if this bundle was created manually. The default value is false.
- **Default value:** false

### IsMultiDay

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### IsOffsiteAppointment

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Any type of work that can be done remotely.
- **Default value:** false

### IsPinned

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of the address where the service appointments is completed. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

To integrate data from an external data source for latitude, map your data to the` ServiceAppointment.Latitude` and not the `ServiceAppointment.FSL__InternalSLRGeolocation__Latitude__s` field.

This field is available in the API only.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of the address where the service appointment is completed. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

To integrate data from an external data source for longitude, map your data to the `ServiceAppointment.Longitude` and not the `ServiceAppointment.FSL__InternalSLRGeolocation__Longitude__s` field.

This field is available in the API only.

### MayScheduleOverLowerPriority

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### ModificationSource

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 66.0

### ParentRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The parent record associated with the appointment. The parent record can’t be updated after the service appointment is created.

This is a polymorphic relationship field.
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), CareProgramEnrollee, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), ClinicalServiceRequest, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [ProductServiceCampaignItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitem.html), ServiceAppointmentGroup, [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

### ParentRecordStatusCategory

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** (Read only) The `Status Category` of the parent record. If the parent record is a work order or work order line item, this field is populated; otherwise, it remains blank.

### ParentRecordType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Read only) The type of parent record: Account, Asset, Lead, Opportunity, Work Order, or Work Order Line Item.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code where the work order is completed. Maximum length is 20 characters.

### ReceiptOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** ReceiptOrder
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### RelatedBundleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 53.0
- **Description:** The bundle that this service appointment is a member of.

This is a relationship field.
- **Relationship name:** RelatedBundle
- **Relationship type:** relationship
- **Refers to:** [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html)

### RelatedObjectId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** RelatedObject
- **Relationship type:** polymorphic
- **Refers to:** Interaction, Visit

### SchedEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time at which the appointment is scheduled to end. If you are using the Field Service managed package with the scheduling optimizer, this field is populated once the appointment is assigned to a resource. `Scheduled End` – `Scheduled Start` = `Estimated Duration`.

### SchedStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time at which the appointment is scheduled to start. If you are using the Field Service managed package with the scheduling optimizer, this field is populated once the appointment is assigned to a resource.

### SchedulingMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0

### SchedulingPriority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### ServiceDocumentTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The template ID which sets the template for each service document for the Document Builder feature.

### ServiceNote

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 39.0

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** The service territory associated with the appointment. If the parent record is a work order or work order line item, the appointment inherits its parent’s service territory.

This is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### ShouldAutoSchedule

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Default value:** false

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state where the service appointment is completed. Maximum length is 80 characters.

### StateCode

- **Type:** string
- **Properties:** Create, Nillable, Update

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the appointment. The picklist includes the following values, which can be customized:

While you can set the status to null via the API, setting the status to null returns an error. To prevent errors, use one of the picklist values.
- **Possible values:**
  - **None** — None — Default value.
  - **Scheduled** — Scheduled — Appointment has been assigned to a service resource.
  - **Dispatched** — Dispatched — Assigned service resource has been notified about their assignment.
  - **In Progress** — In Progress — Work has begun.
  - **Completed** — Completed — Work is complete.
  - **Cannot Complete** — Cannot Complete — Work could not be completed.
  - **Canceled** — Canceled — Work is canceled, typically before any work began

### StatusCategory

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 38.0
- **Description:** The category that each `Status` value falls into. The `Status Category` field’s values are identical to the default `Status` values.

If you create custom `Status` values, you must indicate which category it belongs to. For example, if you create a `Customer Absent` value, you may decide that it belongs in the `Cannot Complete` category. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street number and name where the service appointment is completed.

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A short phrase describing the appointment.

### TimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0

### Transaction

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The last transaction ID of the scheduling and optimization request that updated this object. The transaction ID is automatically generated and populated by the Enhanced Scheduling and Optimization engine.

### TravelTimeBuffer

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 40.0
- **Description:** The work type associated with the service appointment. The work type is inherited from the appointment’s parent record if the parent is a work order or work order line item. If Lightning Scheduler is also in use, this field is editable. However, users see an error if they update it to list a different work type than the parent record’s work type.

This is a relationship field.
- **Relationship name:** WorkType
- **Relationship type:** relationship
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Usage

Service appointments always have a parent record, which can be a work order, work order line item, opportunity, account, or asset. The type of parent record tells you about the nature of the service appointment:

- Service appointments on *work orders* and *work order line items* offer a more detailed view of the work being performed. While work orders and work order line items let you enter general information about a task, service appointments are where you add the details about scheduling and ownership.
- Service appointments on *assets* represent work being performed on the asset.
- Service appointments on *accounts* represent work being performed for the account.
- Service appointments on *opportunities* represent work that is related to the opportunity.
- Service appointments on *leads* represent work that is related to lead—for example, a site visit to pursue a promising lead.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceAppointmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ServiceAppointmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceAppointmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ServiceAppointmentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ServiceAppointmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

