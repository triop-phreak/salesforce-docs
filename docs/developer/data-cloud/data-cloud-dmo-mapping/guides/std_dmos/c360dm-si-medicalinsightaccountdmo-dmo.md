---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cc76d4f9cdeda4aac18cab43bcb79b4a5d6106ba27a30ee31504d811a5065ef
title: Medical Insight Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-medicalinsightaccountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightaccountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8efb3a0b71eafe76229579870fa3eb0f0dc174a8eb780683d1cfe1bcb7a3d88e
products:
  - Data 360
---
# Medical Insight Account DMO

Represents the medical insight and it's associated account.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MedicalInsightAccount_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MedicalInsightId** has a FOREIGNKEY relationship with the [Medical Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicalinsightdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_MedicalInsightId](#kq_medicalinsightid)
- [MedicalInsightAcctName](#medicalinsightacctname)
- [MedicalInsightId](#medicalinsightid)
- [ReasonType](#reasontype)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the medical insight.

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
- **Description:** The unique identifier of the medical insight account.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicalInsightId

- **Field API Name:** `KQ_MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicalInsightId

### MedicalInsightAcctName

- **Field API Name:** `MedicalInsightAcctName__c`
- **Data Type:** TEXT
- **Description:** The name of the medical insight account record.

### MedicalInsightId

- **Field API Name:** `MedicalInsightId__c`
- **Data Type:** TEXT
- **Description:** The medical insight linked to the account.

### ReasonType

- **Field API Name:** `ReasonType__c`
- **Data Type:** TEXT
- **Description:** The reason for linking the account to the medical insight.
