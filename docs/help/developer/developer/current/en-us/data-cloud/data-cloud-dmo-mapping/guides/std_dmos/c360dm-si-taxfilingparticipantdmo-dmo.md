---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d456b1545b851648f9b1c61d19b304c83d2a8d5a902e599852362201b809848
title: Tax Filing Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxfilingparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d059d2ab51739d8264e23e1427cb11bd068d6f5534e57c3ef7aa9b22feb68ec
products:
  - Data 360
---
# Tax Filing Participant DMO

A participant on a specific tax filing in a defined role, such as filer, spouse, dependent, partner, beneficiary, tax preparer, or authorized representative. Includes dependent-eligibility attributes where applicable.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxFilingParticipant_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxFilingId** has a FOREIGNKEY relationship with the [Tax Filing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyIdentificationId** has a FOREIGNKEY relationship with the [Party Identification DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyidentificationdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DependentType](#dependenttype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsDependent](#isdependent)
- [IsDisabled](#isdisabled)
- [IsJointFiler](#isjointfiler)
- [IsStudent](#isstudent)
- [IsTaxPreparer](#istaxpreparer)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [PartyIdentificationId](#partyidentificationid)
- [RelationshipName](#relationshipname)
- [TaxFilingId](#taxfilingid)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the account participant. Possible values are business filer, preparer firm, etc.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DependentType

- **Field API Name:** `DependentType__c`
- **Data Type:** TEXT
- **Description:** The dependent classification for the filing's jurisdiction. For US filings: Qualifying Child or Qualifying Relative. For India filings: Dependent Disabled (80DD), Dependent Medical (80DDB), or HUF Member. For Canada filings: Eligible Dependent or Infirm Dependent.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this tax filing participant.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** The ID of the individual participant. Possible values are: filer, spouse, dependent, preparer.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDependent

- **Field API Name:** `IsDependent__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is a dependent (true) or isn't a dependent (false).

### IsDisabled

- **Field API Name:** `IsDisabled__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the dependent has a qualifying disability (true) or not (false).

### IsJointFiler

- **Field API Name:** `IsJointFiler__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is a joint filer (true) or isn't (false).

### IsStudent

- **Field API Name:** `IsStudent__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the dependent was a full-time student during the tax year (true) or wasn't (false).

### IsTaxPreparer

- **Field API Name:** `IsTaxPreparer__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is a tax preparer (true) or isn't (false).

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### PartyIdentificationId

- **Field API Name:** `PartyIdentificationId__c`
- **Data Type:** TEXT
- **Description:** The Taxpayer Identification Number (TIN) record linked to this tax participant. Supported TIN types are Social Security Number (SSN), Employer Identification Number (EIN), Permanent Account Number (PAN), and National Insurance Number (NINO).

### RelationshipName

- **Field API Name:** `RelationshipName__c`
- **Data Type:** TEXT
- **Description:** The participant's role on the filing. Possible Filer values are: Primary, Spouse, Primary Business, Partner, Beneficiary, Grantor, HUF Member. Possible Dependent values are: Son, Daughter, Stepchild, Foster Child, Adopted Child, Sibling, Half Sibling, Step Sibling, Grandchild, Niece, Nephew, Parent, Grandparent, Aunt, Uncle, Cousin, In-Law, Other. Possible Preparer values are: Tax Preparer, Authorized Representative.

### TaxFilingId

- **Field API Name:** `TaxFilingId__c`
- **Data Type:** TEXT
- **Description:** The specific filing that this participant appears on.
