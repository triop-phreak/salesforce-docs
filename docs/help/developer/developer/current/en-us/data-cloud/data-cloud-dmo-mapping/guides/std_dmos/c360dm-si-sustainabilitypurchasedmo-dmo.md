---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4b55ff7c5f1ef2624e5c6536769a1de28ed14a8ec59c094fe4291d0303c3141
title: Sustainability Purchase DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sustainabilitypurchasedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilitypurchasedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d2a086ca915f0ce4245dc9418ce547ba9df3e7cd7cba5a52a053b0861afb6a8
products:
  - Data 360
---
# Sustainability Purchase DMO

Represents the purchase of sustainability-related products or services.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SustainabilityPurchase_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BrokerId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.


## Fields

- [BillingAddress](#billingaddress)
- [BrokerId](#brokerid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceNumberTxt](#invoicenumbertxt)
- [KQ_BrokerId](#kq_brokerid)
- [KQ_Id](#kq_id)
- [PurchaseOrderNumberTxt](#purchaseordernumbertxt)
- [SustainabilityPurchaseName](#sustainabilitypurchasename)
- [Type](#type)

### BillingAddress

- **Field API Name:** `BillingAddress__c`
- **Data Type:** TEXT
- **Description:** The billing address associated with the sustainability purchase.

### BrokerId

- **Field API Name:** `BrokerId__c`
- **Data Type:** TEXT
- **Description:** The supplier that's the broker responsible for facilitating the supply of carbon credits.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the sustainability purchase.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier of the sustainability purchase record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the sustainability purchase record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvoiceNumberTxt

- **Field API Name:** `InvoiceNumberTxt__c`
- **Data Type:** TEXT
- **Description:** The invoice number associated with the sustainability purchase.

### KQ_BrokerId

- **Field API Name:** `KQ_BrokerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BrokerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PurchaseOrderNumberTxt

- **Field API Name:** `PurchaseOrderNumberTxt__c`
- **Data Type:** TEXT
- **Description:** The purchase order number associated with the sustainability purchase.

### SustainabilityPurchaseName

- **Field API Name:** `SustainabilityPurchaseName__c`
- **Data Type:** TEXT
- **Description:** The name of the sustainability purchase record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of sustainability purchase.
