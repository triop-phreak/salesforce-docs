---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63139baa8523168eb468872f4a83fd693079c3ebd15c35b7396e97772dd38605
title: Tax Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxaccountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48aa4984aadd430a70c3d37ba70853b417adb47c36a78b6ced550585c414a924
products:
  - Data 360
---
# Tax Account DMO

A taxpayer's account with a tax authority for a specific tax type. The account is keyed to the taxpayer party and their tax identification number (for example, SSN, EIN, PAN, NINO).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxAccount_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyIdentificationId** has a FOREIGNKEY relationship with the [Party Identification DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyidentificationdmo-dmo.md) `Id` field.
- **TaxTypeId** has a FOREIGNKEY relationship with the [Tax Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxtypedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_PartyIdentificationId](#kq_partyidentificationid)
- [KQ_TaxTypeId](#kq_taxtypeid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [PartyIdentificationId](#partyidentificationid)
- [Status](#status)
- [TaxAccountIdentifier](#taxaccountidentifier)
- [TaxAccountName](#taxaccountname)
- [TaxTypeId](#taxtypeid)
- [ValidFromDateTime](#validfromdatetime)
- [ValidToDateTime](#validtodatetime)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The individual or business account associated with this tax account.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the record was created.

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
- **Description:** The unique identifier for this tax account.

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

### KQ_PartyIdentificationId

- **Field API Name:** `KQ_PartyIdentificationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyIdentificationId

### KQ_TaxTypeId

- **Field API Name:** `KQ_TaxTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TaxTypeId

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the record was last modified.

### PartyIdentificationId

- **Field API Name:** `PartyIdentificationId__c`
- **Data Type:** TEXT
- **Description:** The Taxpayer Identification Number (TIN) record linked to this account. Supported TIN types are Social Security Number (SSN), Employer Identification Number (EIN), Permanent Account Number (PAN), and National Insurance Number (NINO).

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the tax account. Possible values are Active, Inactive, Closed, or Suspended.

### TaxAccountIdentifier

- **Field API Name:** `TaxAccountIdentifier__c`
- **Data Type:** TEXT
- **Description:** The taxpayer identifier for this account. Possible values are Social Security Number (SSN), Permanent Account Number (PAN), or Employer Identification Number (EIN).

### TaxAccountName

- **Field API Name:** `TaxAccountName__c`
- **Data Type:** TEXT
- **Description:** The display name for this tax account. For example, "Income - 1234" where 1234 is the last four digits of the taxpayer identifier.

### TaxTypeId

- **Field API Name:** `TaxTypeId__c`
- **Data Type:** TEXT
- **Description:** The tax type for this account. Possible values are Income, Payroll, Goods and Services Tax (GST), or Value Added Tax (VAT).

### ValidFromDateTime

- **Field API Name:** `ValidFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the account was opened with the tax authority.

### ValidToDateTime

- **Field API Name:** `ValidToDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the account was closed. This field is empty if the account is active.
