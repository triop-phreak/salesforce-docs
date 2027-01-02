---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3340737d04e51d028aa962cec19c7365741b891e656e2c91ef54f21d2836b38
title: Mng Event Resource DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventresourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventresourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e28b099d5075f82bcbd3ae409775074ede45fa3350c9fd1d17f0d8872479f7c8
products:
  - Data 360
---
# Mng Event Resource DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventResource_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MngEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **ExpenseTypeId** has a FOREIGNKEY relationship with the [Expense Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expensetypedmo-dmo.md) `Id` field.
- **ProductReferenceId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductReferenceId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.
- **SelectedLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **SelectedLocationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SelectedAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **SelectedAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.


## Fields

- [Amount](#amount)
- [AmountDeviationReasonText](#amountdeviationreasontext)
- [BookingConfirmationText](#bookingconfirmationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DoesAmtDifferFrFairMktVal](#doesamtdifferfrfairmktval)
- [ExpenseTypeId](#expensetypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ExpenseTypeId](#kq_expensetypeid)
- [KQ_Id](#kq_id)
- [KQ_MngEventId](#kq_mngeventid)
- [KQ_ProductReferenceId](#kq_productreferenceid)
- [KQ_SelectedAddressId](#kq_selectedaddressid)
- [KQ_SelectedLocationId](#kq_selectedlocationid)
- [MaximumRate](#maximumrate)
- [MinimumRate](#minimumrate)
- [MngEventId](#mngeventid)
- [ProductReferenceId](#productreferenceid)
- [ProductReferenceObject](#productreferenceobject)
- [Quantity](#quantity)
- [ResourceType](#resourcetype)
- [SelectedAddressId](#selectedaddressid)
- [SelectedAddressObject](#selectedaddressobject)
- [SelectedLocationId](#selectedlocationid)
- [SelectedLocationObject](#selectedlocationobject)
- [SelectedServiceName](#selectedservicename)
- [SelectedVendorDescription](#selectedvendordescription)
- [Status](#status)
- [SuggestedRate](#suggestedrate)

### Amount

- **Field API Name:** `Amount__c`
- **Data Type:** CURRENCY
- **Description:** The resource amount that's required for the managed event resource.

### AmountDeviationReasonText

- **Field API Name:** `AmountDeviationReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for any deviation from the fair market value amount.

### BookingConfirmationText

- **Field API Name:** `BookingConfirmationText__c`
- **Data Type:** TEXT
- **Description:** The unique confirmation number, URL, or reference code provided by the vendor or internal booking system.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `CommentText__c`
- **Data Type:** TEXT
- **Description:** The notes that are attached to the required managed event resource.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DoesAmtDifferFrFairMktVal

- **Field API Name:** `DoesAmtDifferFrFairMktVal__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the amount differs from the fair market value.

### ExpenseTypeId

- **Field API Name:** `ExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** The expense type for which the managed event requires the resource.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the managed event resource.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ExpenseTypeId

- **Field API Name:** `KQ_ExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpenseTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MngEventId

- **Field API Name:** `KQ_MngEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MngEventId

### KQ_ProductReferenceId

- **Field API Name:** `KQ_ProductReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductReferenceId

### KQ_SelectedAddressId

- **Field API Name:** `KQ_SelectedAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SelectedAddressId

### KQ_SelectedLocationId

- **Field API Name:** `KQ_SelectedLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SelectedLocationId

### MaximumRate

- **Field API Name:** `MaximumRate__c`
- **Data Type:** CURRENCY
- **Description:** The maximum rate for the event resource.

### MinimumRate

- **Field API Name:** `MinimumRate__c`
- **Data Type:** CURRENCY
- **Description:** The minimum rate for the event resource.

### MngEventId

- **Field API Name:** `MngEventId__c`
- **Data Type:** TEXT
- **Description:** The managed event that requires this resource.

### ProductReferenceId

- **Field API Name:** `ProductReferenceId__c`
- **Data Type:** TEXT
- **Description:** The product or category that's required for the managed event.

### ProductReferenceObject

- **Field API Name:** `ProductReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Then product object name associated with the managed event resource.

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The notes that are attached to the required business meet resource.

### ResourceType

- **Field API Name:** `ResourceType__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of the resource based on current business logic. For example Human Resource, equipment, or venue.

### SelectedAddressId

- **Field API Name:** `SelectedAddressId__c`
- **Data Type:** TEXT
- **Description:** Specifies the address associated with the managed event resource with respect to a location or account.

### SelectedAddressObject

- **Field API Name:** `SelectedAddressObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the selected addresss.

### SelectedLocationId

- **Field API Name:** `SelectedLocationId__c`
- **Data Type:** TEXT
- **Description:** The location or account that is associated with the managed event resource.

### SelectedLocationObject

- **Field API Name:** `SelectedLocationObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the selected location.

### SelectedServiceName

- **Field API Name:** `SelectedServiceName__c`
- **Data Type:** TEXT
- **Description:** The name or description of the service associated with the managed event resource.

### SelectedVendorDescription

- **Field API Name:** `SelectedVendorDescription__c`
- **Data Type:** TEXT
- **Description:** The name and primary details of the third-party provider responsible for the resource.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the current state of the managed event resource. For example, confirmed, pending, or cancelled.

### SuggestedRate

- **Field API Name:** `SuggestedRate__c`
- **Data Type:** CURRENCY
- **Description:** The suggested rate for the event resource.
