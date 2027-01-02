---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33197351e78535607f136ae0178a9cd5e953d3b5b922172815d0fd00f668debe
title: Rebate Program Rbt Type Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogramrbttypeproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttypeproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a794de0731981359b9571c042f559af0e4051db260e8b71cddc2e47d4b2abd6
products:
  - Data 360
---
# Rebate Program Rbt Type Product DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramRbtTypeProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramRebateTypeId** has a FOREIGNKEY relationship with the [Rebate Program Rebate Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrebatetypedmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ProgramRebateTypeId](#kq_programrebatetypeid)
- [ProductId](#productid)
- [ProgramRebateTypeId](#programrebatetypeid)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProgramRebateTypeId

- **Field API Name:** `KQ_ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramRebateTypeId

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product associated with the record.

### ProgramRebateTypeId

- **Field API Name:** `ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** The program rebate type associated with the product.
