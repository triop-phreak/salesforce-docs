---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9c682f5bb54418c750b40acf2495377a8ad4ad337466cde82488460b6e279a7
title: MngEventResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/event-management/standard-objects/sforce-api-objects-mngeventresource.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-mngeventresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ad99f3bfe95e40aac653b1c8ecf85fc5bc737be3b30b2d4695e5699124e7b84
products:
  - Life Sciences
---

# MngEventResource

Represents the details of a resource that's required for a managed event. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Specifies the account associated with the managed event resource.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### AddressId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Specifies the address details when the selected address is associated with a location record.

  This field is a relationship field.

- **Relationship Name**: Address
- **Refers To**: Address

### Amount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount that's required to procure the resource for the managed event.

### AmountDeviationReason

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The business reason for the deviation of actual amount from the standard fair market values.

### BookingConfirmation

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unique confirmation number, URL, or reference code provided by the vendor or internal booking system.

### Comments

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The notes that are attached for the requirements related to the managed event resource.

### ContactPointAddressId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Specifies the address details when the selected address is associated with an account record.

  This field is a relationship field.

- **Relationship Name**: ContactPointAddress
- **Refers To**: ContactPointAddress

### DoesAmtDifferFrFairMktVal

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the actual rate or amount for the managed event resource deviates from the standard Fair Market Value.
- **Default value**: `false`

### EventMgmtFairMarketValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The benchmark rate associated with the managed event resource.

  This field is a relationship field.

- **Relationship Name**: EventMgmtFairMarketValue
- **Refers To**: EventMgmtFairMarketValue

### EventMgmtSvcSpclznId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service classification that is associated with the event plan.

  This field is a relationship field.

- **Relationship Name**: EventMgmtSvcSpclzn
- **Refers To**: EventMgmtSvcSpclzn

### EventMgmtSvcSpclznTierId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service classification tier that is associated with the event plan.

  This field is a relationship field.

- **Relationship Name**: EventMgmtSvcSpclznTier
- **Refers To**: EventMgmtSvcSpclznTier

### ExpenseTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Required. The ID of the expense type associated with the managed event resource.

  This field is a relationship field.

- **Relationship Name**: ExpenseType
- **Refers To**: ExpenseType

### IsLocationResource

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the resource is associated with a location (true) or a service provider (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### LocationId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Specifies the location associated with the managed event resource.

  This field is a relationship field.

- **Relationship Name**: Location
- **Refers To**: Location

### MaximumRate

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The highest acceptable rate for the managed event resource as defined by the linked fair market value benchmark.

### MinimumRate

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The lowest acceptable rate for the managed event resource as defined by the linked fair market value benchmark.

### MngEventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the managed event associated with the managed event resource.

  This field is a relationship field.

- **Relationship Name**: MngEvent
- **Relationship Type**: Master-detail
- **Refers To**: MngEvent (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the managed event resource.

### ProductReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the product or category that's required as a resource for the managed event.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProductReferenceRecord
- **Refers To**: Product2, ProductCategory

### Quantity

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The quantity of the resource that's required for the managed event.

### ResourceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the category of the resource based on current business logic. For example Human Resource, equipment, or venue.
- **Possible values**:

  - `Catering`
  - `Venue`

### SelectedAddressId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the address associated with the managed event resource with respect to a location or account.

  This field is a polymorphic relationship field.

- **Relationship Name**: SelectedAddress
- **Refers To**: Address, ContactPointAddress

### SelectedLocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the location or account that is associated with the managed event resource.

  This field is a polymorphic relationship field.

- **Relationship Name**: SelectedLocation
- **Refers To**: Account, Location

### SelectedService

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name or description of the service associated with the managed event resource.

### SelectedVendor

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name and primary details of the third-party provider responsible for the resource.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the current state of the managed event resource. For example, confirmed, pending, or cancelled.

### SuggestedRate

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The recommended or typical rate for the managed event resource based on the fair market value benchmark.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MngEventResourceChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [MngEventResourceFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [MngEventResourceHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
