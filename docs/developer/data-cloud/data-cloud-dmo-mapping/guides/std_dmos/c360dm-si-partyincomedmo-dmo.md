---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88a115e16733982e42441073edfbb8b10b257743e777fe6eb36ccf3347fd99ac
title: Party Income DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyincomedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyincomedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a66e064a92468f7cab238e68bd1e420bd815a8ddf9eee9bdc15add78b7110fb4
products:
  - Data 360
---
# Party Income DMO

## Object Properties

**Object API Name:** `ssot__PartyIncome__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyIncomeSourceId** has a FOREIGNKEY relationship with the [Person Employment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personemploymentdmo-dmo.md) `Id` field.
- **PartyIncomeSourceId** has a FOREIGNKEY relationship with the [Party Financial Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyfinancialassetdmo-dmo.md) `Id` field.
- **EmployerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ApprovedRecordId** has a FOREIGNKEY relationship with the [Party Income DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyincomedmo-dmo.md) `Id` field.
- **VerifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ApprovedRecordId](#approvedrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeReason](#changereason)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Employer](#employer)
- [EmployerAddress](#employeraddress)
- [EmployerId](#employerid)
- [EmployerName](#employername)
- [EmployerPhone](#employerphone)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [IncomeAmount](#incomeamount)
- [IncomeFrequency](#incomefrequency)
- [IncomeLossPercent](#incomelosspercent)
- [IncomeStatus](#incomestatus)
- [IncomeType](#incometype)
- [InternalOrganizationId](#internalorganizationid)
- [JobTitle](#jobtitle)
- [KQ_ApprovedRecordId](#kq_approvedrecordid)
- [KQ_EmployerId](#kq_employerid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_PartyId](#kq_partyid)
- [KQ_PartyIncomeSourceId](#kq_partyincomesourceid)
- [KQ_VerifiedById](#kq_verifiedbyid)
- [Name](#name)
- [NetIncome](#netincome)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [PartyId](#partyid)
- [PartyIncomeSourceId](#partyincomesourceid)
- [PartyIncomeSourceObjectName](#partyincomesourceobjectname)
- [StartDateTime](#startdatetime)
- [VerifiedById](#verifiedbyid)

### ApprovedRecordId

- **Field API Name:** `ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** The approved income record that this record proposes a change to. The system populates this field when an applicant submits a change to existing approved income.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeReason

- **Field API Name:** `ssot__ChangeReason__c`
- **Data Type:** TEXT
- **Description:** The reason for change in income.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Employer

- **Field API Name:** `ssot__Employer__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the employer.

### EmployerAddress

- **Field API Name:** `ssot__EmployerAddress__c`
- **Data Type:** TEXT
- **Description:** The employer address.

### EmployerId

- **Field API Name:** `ssot__EmployerId__c`
- **Data Type:** TEXT
- **Description:** Reference to the employer(account).

### EmployerName

- **Field API Name:** `ssot__EmployerName__c`
- **Data Type:** TEXT
- **Description:** Name of the employer.

### EmployerPhone

- **Field API Name:** `ssot__EmployerPhone__c`
- **Data Type:** TEXT
- **Description:** The employer phone number.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Party Income End Date Time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyIncome record. Maximum size is 15 characters.

### IncomeAmount

- **Field API Name:** `ssot__IncomeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Income Amount for the Party.

### IncomeFrequency

- **Field API Name:** `ssot__IncomeFrequency__c`
- **Data Type:** TEXT
- **Description:** The frequency of the Income. For example, Weekly, Monthly.

### IncomeLossPercent

- **Field API Name:** `ssot__IncomeLossPercent__c`
- **Data Type:** DOUBLE
- **Description:** Percentage difference between the Income Amount and Net Income.

### IncomeStatus

- **Field API Name:** `ssot__IncomeStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the Income. For example, Active, Inactive.

### IncomeType

- **Field API Name:** `ssot__IncomeType__c`
- **Data Type:** TEXT
- **Description:** The type of the Income. For example, Salary, Wages.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobTitle

- **Field API Name:** `ssot__JobTitle__c`
- **Data Type:** TEXT
- **Description:** The job title of the Party.

### KQ_ApprovedRecordId

- **Field API Name:** `KQ_ApprovedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApprovedRecordId

### KQ_EmployerId

- **Field API Name:** `KQ_EmployerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmployerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_PartyIncomeSourceId

- **Field API Name:** `KQ_PartyIncomeSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyIncomeSourceId

### KQ_VerifiedById

- **Field API Name:** `KQ_VerifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VerifiedById

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Party Income.

### NetIncome

- **Field API Name:** `ssot__NetIncome__c`
- **Data Type:** DOUBLE
- **Description:** Net Income of the Party after deductions.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Reference to the object that owns this record.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated party for the financial plan.

### PartyIncomeSourceId

- **Field API Name:** `ssot__PartyIncomeSourceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party Income source record. For example, Claim;PartyFinancialAsset;PersonEmployment;Application.

### PartyIncomeSourceObjectName

- **Field API Name:** `ssot__PartyIncomeSourceObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the source object. For example, Claim;PartyFinancialAsset;PersonEmployment;Application.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Party Income Start Date Time.

### VerifiedById

- **Field API Name:** `VerifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who reviewed and approved the income record during the verification process.
