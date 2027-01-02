---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f47f35fc62ce6d5a257e907999a8f71562054f536477e94761f74a1a094449eb
title: Account Plan Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b7fd5311b2d4df035e1f89126361c6ec86c431d93954125873c92ea784e57ef
products:
  - Data 360
---
# Account Plan Product DMO

Represents all the products associated with an account plan or its objectives.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanId** has a FOREIGNKEY relationship with the [Account Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplandmo-dmo.md) `Id` field.
- **AccountPlanObjectiveId** has a FOREIGNKEY relationship with the [Account Plan Objective DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanobjectivedmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanId](#accountplanid)
- [AccountPlanObjectiveId](#accountplanobjectiveid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanId](#kq_accountplanid)
- [KQ_AccountPlanObjectiveId](#kq_accountplanobjectiveid)
- [KQ_Id](#kq_id)
- [KQ_ProductRecordId](#kq_productrecordid)
- [ProductObject](#productobject)
- [ProductRecordId](#productrecordid)

### AccountPlanId

- **Field API Name:** `AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AccountPlanObjectiveId

- **Field API Name:** `AccountPlanObjectiveId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountPlanId

- **Field API Name:** `KQ_AccountPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanId

### KQ_AccountPlanObjectiveId

- **Field API Name:** `KQ_AccountPlanObjectiveId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanObjectiveId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductRecordId

- **Field API Name:** `KQ_ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductRecordId

### ProductObject

- **Field API Name:** `ProductObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product object.

### ProductRecordId

- **Field API Name:** `ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
