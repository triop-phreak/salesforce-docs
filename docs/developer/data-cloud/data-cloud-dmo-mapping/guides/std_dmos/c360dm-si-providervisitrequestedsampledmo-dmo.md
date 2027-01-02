---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86b679b159a979eb544887407702eab3c38c010ea275b99ece59d8e08ef9c293
title: Provider Visit Requested Sample DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-providervisitrequestedsampledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitrequestedsampledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4faa385ee62a9c05f3408a5b8d75df79b960d6905951f5ff97dca32cbf6cec5
products:
  - Data 360
---
# Provider Visit Requested Sample DMO

## Object Properties

**Object API Name:** `ssot__ProviderVisitRequestedSample__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderVisitId** has a FOREIGNKEY relationship with the [Provider Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [ActualDeliveryDate](#actualdeliverydate)
- [AdditionalInformationText](#additionalinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryStatus](#deliverystatus)
- [DistributorName](#distributorname)
- [ExpectedDeliveryDate](#expecteddeliverydate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsCalcForDirToPhysician](#iscalcfordirtophysician)
- [IsTrackedForSmplTrxnLimit](#istrackedforsmpltrxnlimit)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ProviderVisitId](#kq_providervisitid)
- [OrderTrackingIdentifier](#ordertrackingidentifier)
- [ProductId](#productid)
- [ProviderVisitId](#providervisitid)
- [RequestedQuantity](#requestedquantity)
- [ShippedQuantity](#shippedquantity)
- [ShippingDate](#shippingdate)
- [ViolationType](#violationtype)
- [WarningMessage](#warningmessage)

### ActualDeliveryDate

- **Field API Name:** `ssot__ActualDeliveryDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the samples are delivered to the provider.

### AdditionalInformationText

- **Field API Name:** `ssot__AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Information captured on Provider Visit Requested Sample submission for auditability.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryStatus

- **Field API Name:** `ssot__DeliveryStatus__c`
- **Data Type:** TEXT
- **Description:** Delivery Status of the Sample order.

### DistributorName

- **Field API Name:** `ssot__DistributorName__c`
- **Data Type:** TEXT
- **Description:** Name of the distributor for the samples.

### ExpectedDeliveryDate

- **Field API Name:** `ssot__ExpectedDeliveryDate__c`
- **Data Type:** DATEONLY
- **Description:** Expected Delivery date of the samples.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProviderVisitRequestedSample record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCalcForDirToPhysician

- **Field API Name:** `ssot__IsCalcForDirToPhysician__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the samples have been calculated for Territory Product Quantity Allocation.

### IsTrackedForSmplTrxnLimit

- **Field API Name:** `ssot__IsTrackedForSmplTrxnLimit__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the samples are tracked in Sample Limit Transaction.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProviderVisitId

- **Field API Name:** `KQ_ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitId

### OrderTrackingIdentifier

- **Field API Name:** `ssot__OrderTrackingIdentifier__c`
- **Data Type:** TEXT
- **Description:** Tracking number of the sample shipment.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Sample product requested by the provider.

### ProviderVisitId

- **Field API Name:** `ssot__ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** The associated Provider Visit record.

### RequestedQuantity

- **Field API Name:** `ssot__RequestedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Requested quantity of the samples.

### ShippedQuantity

- **Field API Name:** `ssot__ShippedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Shipped quantity of the samples.

### ShippingDate

- **Field API Name:** `ssot__ShippingDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the samples are shipped.

### ViolationType

- **Field API Name:** `ssot__ViolationType__c`
- **Data Type:** TEXT
- **Description:** Indicates the type of limit that's  violated.

### WarningMessage

- **Field API Name:** `ssot__WarningMessage__c`
- **Data Type:** TEXT
- **Description:** Warning message appeared for the validation of territory product quantity allocation.
