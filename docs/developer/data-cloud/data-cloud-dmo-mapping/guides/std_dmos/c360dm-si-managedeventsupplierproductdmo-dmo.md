---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6f5a27c5ee475faef1e85940e9427a4547ef4e0d2118ed58f98470abf476b69
title: Mng Event Supplier Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventsupplierproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventsupplierproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baf3a21486501ba8a14b952bfed6068f1a9bf320d2c1c483b7c1fd94ba7dbf80
products:
  - Data 360
---
# Mng Event Supplier Product DMO

Represents the goods or services provided by a supplier for a managed event.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventSupplierProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **SupplierProductId** has a FOREIGNKEY relationship with the [Supplier Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductdmo-dmo.md) `Id` field.
- **ExpenseTypeId** has a FOREIGNKEY relationship with the [Expense Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expensetypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractedRate](#contractedrate)
- [ContractedRateDevReasonText](#contractedratedevreasontext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DoesCntrRtDifferFairMktVal](#doescntrrtdifferfairmktval)
- [ExpenseTypeId](#expensetypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ExpenseTypeId](#kq_expensetypeid)
- [KQ_Id](#kq_id)
- [KQ_ManagedEventId](#kq_managedeventid)
- [KQ_SupplierProductId](#kq_supplierproductid)
- [ManagedEventId](#managedeventid)
- [MaximumRate](#maximumrate)
- [MinimumRate](#minimumrate)
- [Quantity](#quantity)
- [Status](#status)
- [SuggestedRate](#suggestedrate)
- [SupplierProductId](#supplierproductid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractedRate

- **Field API Name:** `ContractedRate__c`
- **Data Type:** CURRENCY
- **Description:** The actual rate agreed upon with the supplier for the supplier product associated with the managed event.

### ContractedRateDevReasonText

- **Field API Name:** `ContractedRateDevReasonText__c`
- **Data Type:** TEXT
- **Description:** The business reason for the deviation of actual amount from the standard fair market value.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DoesCntrRtDifferFairMktVal

- **Field API Name:** `DoesCntrRtDifferFairMktVal__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the actual rate of the supplier product deviates from the standard fair market value.

### ExpenseTypeId

- **Field API Name:** `ExpenseTypeId__c`
- **Data Type:** TEXT
- **Description:** The expense type for which the managed event requires the supplier product.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the DMO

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

### KQ_ManagedEventId

- **Field API Name:** `KQ_ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventId

### KQ_SupplierProductId

- **Field API Name:** `KQ_SupplierProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierProductId

### ManagedEventId

- **Field API Name:** `ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** The managed event for which the supplier product is required.

### MaximumRate

- **Field API Name:** `MaximumRate__c`
- **Data Type:** CURRENCY
- **Description:** The highest acceptable rate for the supplier product as defined by the linked fair market value benchmark.

### MinimumRate

- **Field API Name:** `MinimumRate__c`
- **Data Type:** CURRENCY
- **Description:** The lowest acceptable rate for the supplier product as defined by the linked fair market value benchmark.

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of units of the supplier product that's required for the managed event.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the supplier's status for the fulfillment of the product that's required for the managed event.

### SuggestedRate

- **Field API Name:** `SuggestedRate__c`
- **Data Type:** CURRENCY
- **Description:** The recommended or typical rate for the supplier product based on the fair market value benchmark.

### SupplierProductId

- **Field API Name:** `SupplierProductId__c`
- **Data Type:** TEXT
- **Description:** The supplier product associated with the managed event.
