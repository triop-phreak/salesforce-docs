---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7479813eb7ca04af6942040cf8e81d7ca63f31cb458b0b2ae1e1635a3cac260
title: Sales Territory Acct Recommended Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesterritoryaccountrcmdactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritoryaccountrcmdactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44b1554ff69289db3158c2e2535e20f1313911aa249f80ab43a9ad488300d8d3
products:
  - Data 360
---
# Sales Territory Acct Recommended Action DMO

## Object Properties

**Object API Name:** `ssot__SalesTerritoryAccountRcmdAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesTerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.
- **ActionReferenceRecordId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ActionReferenceRecordId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [ActionCreationDateTime](#actioncreationdatetime)
- [ActionReferenceObject](#actionreferenceobject)
- [ActionReferenceRecordId](#actionreferencerecordid)
- [ActionType](#actiontype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [DueDate](#duedate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ActionReferenceRecordId](#kq_actionreferencerecordid)
- [KQ_Id](#kq_id)
- [KQ_SalesTerritoryId](#kq_salesterritoryid)
- [Name](#name)
- [SalesTerritoryId](#salesterritoryid)
- [SkipReasonText](#skipreasontext)
- [Status](#status)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the territory account recommended action.

### ActionCreationDateTime

- **Field API Name:** `ssot__ActionCreationDateTime__c`
- **Data Type:** DATEONLY
- **Description:** The date and time when the recommended action was created and referenced.

### ActionReferenceObject

- **Field API Name:** `ssot__ActionReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the action reference record id.

### ActionReferenceRecordId

- **Field API Name:** `ssot__ActionReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The action reference record associated with the recommended action.

### ActionType

- **Field API Name:** `ssot__ActionType__c`
- **Data Type:** TEXT
- **Description:** The type of recommended action.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** The additional information about the recommended action, such as AI-generated reasons for skipping recommended actions or other comments.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATEONLY
- **Description:** The due date for completing the recommended action.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesTerritoryAccountRcmdAction record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ActionReferenceRecordId

- **Field API Name:** `KQ_ActionReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionReferenceRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesTerritoryId

- **Field API Name:** `KQ_SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesTerritoryId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The auto generated name of the territory account recommended action record.

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The territory associated with the territory account recommended action.

### SkipReasonText

- **Field API Name:** `ssot__SkipReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for skipping the recommended activity.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The current state of the recommended activity.
