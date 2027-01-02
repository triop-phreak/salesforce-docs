---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40e1e1617091e962b380aef07a36fd71b6eae736893d5262fd3e1ae22e52c5b3
title: Meal Card Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-mealcardactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-mealcardactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f05bfe192b630980aadbb9f7bddf4216c25b35b2c7cc3e7daeb04689cdfec8b8
products:
  - Data 360
---
# Meal Card Activity DMO

## Object Properties

**Object API Name:** `ssot__MealCardActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermId](#academictermid)
- [ActivityDateTime](#activitydatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LocationId](#kq_locationid)
- [LocationId](#locationid)
- [LocationName](#locationname)
- [MealCardBalanceAmount](#mealcardbalanceamount)
- [Name](#name)
- [TransactionAmount](#transactionamount)
- [TransactionType](#transactiontype)

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The academic term when the transaction took place.

### ActivityDateTime

- **Field API Name:** `ssot__ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the transaction.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MealCardActivity record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person associated with the transaction.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The transaction's location ID.

### LocationName

- **Field API Name:** `ssot__LocationName__c`
- **Data Type:** TEXT
- **Description:** The name of the location for the meal card activity. Maximum size is 255 characters.

### MealCardBalanceAmount

- **Field API Name:** `ssot__MealCardBalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The balance on the person's meal card.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the meal card transaction.

### TransactionAmount

- **Field API Name:** `ssot__TransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The transaction amount for the meal card activity.

### TransactionType

- **Field API Name:** `ssot__TransactionType__c`
- **Data Type:** TEXT
- **Description:** The transaction type. Examples: Purchase, Deposit, Inquiry.
