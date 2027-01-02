---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23525a78b7d81e7137797151a58e73b1cd1a2e7f1ba0b1bdfb600d98e1958391
title: Lead Line Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-leadlineitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leadlineitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d331335de6bbeb2d2dda860098b79e80aadccf6d0f01015d4f88688c9555bf06
products:
  - Data 360
---
# Lead Line Item DMO

Represents items (one or more) such as vehicles, accessories, parts that are associated with a lead.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LeadLineItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LeadId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **ParentLeadItemId** has a FOREIGNKEY relationship with the [Lead Line Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leadlineitemdmo-dmo.md) `Id` field.
- **ProductCategoryId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Classification](#classification)
- [Condition](#condition)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InterestType](#interesttype)
- [InternalOrganizationId](#internalorganizationid)
- [ItemType](#itemtype)
- [ItemUniqueIdentifier](#itemuniqueidentifier)
- [KQ_Id](#kq_id)
- [KQ_LeadId](#kq_leadid)
- [KQ_ParentLeadItemId](#kq_parentleaditemid)
- [KQ_ProductCategoryId](#kq_productcategoryid)
- [KQ_ProductId](#kq_productid)
- [LeadId](#leadid)
- [LeadLineItemName](#leadlineitemname)
- [ParentLeadItemId](#parentleaditemid)
- [PriceType](#pricetype)
- [ProductCategoryId](#productcategoryid)
- [ProductId](#productid)
- [Quantity](#quantity)
- [UnitPrice](#unitprice)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Classification

- **Field API Name:** `Classification__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the classification.

### Condition

- **Field API Name:** `Condition__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the condition.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InterestType

- **Field API Name:** `InterestType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the interest type.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemType

- **Field API Name:** `ItemType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the item type.

### ItemUniqueIdentifier

- **Field API Name:** `ItemUniqueIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the item unique identifier.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LeadId

- **Field API Name:** `KQ_LeadId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadId

### KQ_ParentLeadItemId

- **Field API Name:** `KQ_ParentLeadItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentLeadItemId

### KQ_ProductCategoryId

- **Field API Name:** `KQ_ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductCategoryId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LeadId

- **Field API Name:** `LeadId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LeadLineItemName

- **Field API Name:** `LeadLineItemName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the lead line item name.

### ParentLeadItemId

- **Field API Name:** `ParentLeadItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PriceType

- **Field API Name:** `PriceType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the price type.

### ProductCategoryId

- **Field API Name:** `ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### UnitPrice

- **Field API Name:** `UnitPrice__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the unit price. Do not include currency symbols or commas.
