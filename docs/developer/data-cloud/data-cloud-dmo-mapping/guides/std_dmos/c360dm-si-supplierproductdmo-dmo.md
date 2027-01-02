---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cc65fa868c748fce46866ec0b5a2b5de3c531c812f2c4556db3650faf379d69
title: Supplier Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-supplierproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaf7de3880d679b34a1cd243202776e7c5b959b314524be45523371714397971
products:
  - Data 360
---
# Supplier Product DMO

Represents the products or services that a supplier provides to a company.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SupplierProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SupplierId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **DefaultProductEmssnFctrId** has a FOREIGNKEY relationship with the [Product Emissions Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productemissionsfactordmo-dmo.md) `Id` field.
- **ProductCategoryId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.


## Fields

- [AttributeEndDate](#attributeenddate)
- [AttributeStartDate](#attributestartdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultProductEmssnFctrId](#defaultproductemssnfctrid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActiveInd](#isactiveind)
- [KQ_DefaultProductEmssnFctrId](#kq_defaultproductemssnfctrid)
- [KQ_Id](#kq_id)
- [KQ_ProductCategoryId](#kq_productcategoryid)
- [KQ_ProductId](#kq_productid)
- [KQ_SupplierId](#kq_supplierid)
- [ManufacturerPartNumber](#manufacturerpartnumber)
- [ProductCategoryId](#productcategoryid)
- [ProductId](#productid)
- [SourcingAllocPercentagePct](#sourcingallocpercentagepct)
- [SupplierId](#supplierid)
- [SupplierPartNumber](#supplierpartnumber)
- [SupplierProductName](#supplierproductname)
- [SupplierRankQty](#supplierrankqty)

### AttributeEndDate

- **Field API Name:** `AttributeEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the product attribute becomes inactive.

### AttributeStartDate

- **Field API Name:** `AttributeStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the product attribute becomes active.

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

### DefaultProductEmssnFctrId

- **Field API Name:** `DefaultProductEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** The default emissions factor for the product purchased from the supplier.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the supplier product record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActiveInd

- **Field API Name:** `IsActiveInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the supplier product is active.

### KQ_DefaultProductEmssnFctrId

- **Field API Name:** `KQ_DefaultProductEmssnFctrId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DefaultProductEmssnFctrId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductCategoryId

- **Field API Name:** `KQ_ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductCategoryId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_SupplierId

- **Field API Name:** `KQ_SupplierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierId

### ManufacturerPartNumber

- **Field API Name:** `ManufacturerPartNumber__c`
- **Data Type:** TEXT
- **Description:** OEM or manufacturer part number for the product. Required for traceability when the supplier is a distributor selling third-party brand parts.

### ProductCategoryId

- **Field API Name:** `ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** The category of the product that the supplier offers.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product that the organization purchases from the supplier.

### SourcingAllocPercentagePct

- **Field API Name:** `SourcingAllocPercentagePct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the total purchased quantity allocated to the supplier.

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier that provides the product.

### SupplierPartNumber

- **Field API Name:** `SupplierPartNumber__c`
- **Data Type:** TEXT
- **Description:** Supplier's internal part number or SKU for the product. Critical for purchase orders, traceability, and supplier communications. Different from Product2.ProductCode, which is the customer's part number.

### SupplierProductName

- **Field API Name:** `SupplierProductName__c`
- **Data Type:** TEXT
- **Description:** The name of the supplier product record.

### SupplierRankQty

- **Field API Name:** `SupplierRankQty__c`
- **Data Type:** DOUBLE
- **Description:** The rank of the supplier. The rank helps the organization decide which supplier to engage for a purchase.
