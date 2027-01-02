---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d6d26538bf4e6451b14802c05120ce0230a6cb5e9b5dfc1e6f54f8fd1ca0d96
title: Account Plan Stakeholder Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanstakeholderproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanstakeholderproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e406260546c3af27ef18cb15a680f873e0abc40c90eb35b17776c8286852a70a
products:
  - Data 360
---
# Account Plan Stakeholder Product DMO

This entity represents the relationship between an Account Plan Stakeholder and the specific Products they can influence within that plan.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanStakeholderProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanStakeholderId** has a FOREIGNKEY relationship with the [Account Plan Stakeholder DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanstakeholderdmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanStakeholderId](#accountplanstakeholderid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanStakeholderId](#kq_accountplanstakeholderid)
- [KQ_Id](#kq_id)
- [KQ_ProductRecordId](#kq_productrecordid)
- [ProductRecordId](#productrecordid)
- [ProductRecordObject](#productrecordobject)

### AccountPlanStakeholderId

- **Field API Name:** `AccountPlanStakeholderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `CommentText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the comment text.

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

### KQ_AccountPlanStakeholderId

- **Field API Name:** `KQ_AccountPlanStakeholderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanStakeholderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductRecordId

- **Field API Name:** `KQ_ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductRecordId

### ProductRecordId

- **Field API Name:** `ProductRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductRecordObject

- **Field API Name:** `ProductRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product record object.
