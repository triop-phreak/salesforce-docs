---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3c044601e13e65ca1c2e0e79592f750702b4ae2daa07f634f00054f26001d7c
title: Medical Insight Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-medicalinsightproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95ba1f6c8f454d483046a06875e71c500aaf6d1c70f5a088c6a771b928b88bef
products:
  - Data 360
---
# Medical Insight Product DMO

Represents the product related to the medical insight.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MedicalInsightProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MedicalInsightId** has a FOREIGNKEY relationship with the [Medical Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightdmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayName](#displayname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MedicalInsightId](#kq_medicalinsightid)
- [KQ_ProductRecordId](#kq_productrecordid)
- [MedicalInsightId](#medicalinsightid)
- [MedicalInsightProdtName](#medicalinsightprodtname)
- [ProductRecordId](#productrecordid)
- [ProductRecordObject](#productrecordobject)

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

### DisplayName

- **Field API Name:** `DisplayName__c`
- **Data Type:** TEXT
- **Description:** The name of the product associated with the medical insight.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the medical insight product.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicalInsightId

- **Field API Name:** `KQ_MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicalInsightId

### KQ_ProductRecordId

- **Field API Name:** `KQ_ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductRecordId

### MedicalInsightId

- **Field API Name:** `MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** The medical insight associated with the product.

### MedicalInsightProdtName

- **Field API Name:** `MedicalInsightProdtName__c`
- **Data Type:** TEXT
- **Description:** The name of the medical insight product record.

### ProductRecordId

- **Field API Name:** `ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** The product linked to the medical insight.

### ProductRecordObject

- **Field API Name:** `ProductRecordObject__c`
- **Data Type:** TEXT
- **Description:** The type of the product linked to the medical insight.
