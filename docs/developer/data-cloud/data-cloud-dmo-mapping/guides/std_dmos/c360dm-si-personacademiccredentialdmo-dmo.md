---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 160b1e8ea01eab6a1884c04e785a06f540cc4fdb908a9bf2aadcf985ca27f839
title: Person Academic Credential DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personacademiccredentialdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personacademiccredentialdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41a8dfa245c3a9e555fce95c0f2d4c65dc2b7830a1682e5ac3e12d612939f24d
products:
  - Data 360
---
# Person Academic Credential DMO

## Object Properties

**Object API Name:** `ssot__PersonAcademicCredential__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearnerContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AcademicCredentialId** has a FOREIGNKEY relationship with the [Academic Credential DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academiccredentialdmo-dmo.md) `Id` field.


## Fields

- [AcademicCredentialId](#academiccredentialid)
- [AchievedDate](#achieveddate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CredentialNameText](#credentialnametext)
- [CredentialType](#credentialtype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuerNameText](#issuernametext)
- [KQ_AcademicCredentialId](#kq_academiccredentialid)
- [KQ_Id](#kq_id)
- [KQ_LearnerContactId](#kq_learnercontactid)
- [LearnerContactId](#learnercontactid)
- [Name](#name)
- [QualifAwardedResultType](#qualifawardedresulttype)
- [ThesisTitleText](#thesistitletext)

### AcademicCredentialId

- **Field API Name:** `ssot__AcademicCredentialId__c`
- **Data Type:** TEXT
- **Description:** The Academic Credential that's associated with the Person Academic Credential.

### AchievedDate

- **Field API Name:** `ssot__AchievedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the Contact achieved the Academic Credential.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CredentialNameText

- **Field API Name:** `ssot__CredentialNameText__c`
- **Data Type:** TEXT
- **Description:** The name of the Academic Credential.

### CredentialType

- **Field API Name:** `ssot__CredentialType__c`
- **Data Type:** TEXT
- **Description:** The type of Academic Credential.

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
- **Description:** Required. A unique, system-generated identifier for this PersonAcademicCredential record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuerNameText

- **Field API Name:** `ssot__IssuerNameText__c`
- **Data Type:** TEXT
- **Description:** The institution that grants the Academic Credential.

### KQ_AcademicCredentialId

- **Field API Name:** `KQ_AcademicCredentialId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicCredentialId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearnerContactId

- **Field API Name:** `KQ_LearnerContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerContactId

### LearnerContactId

- **Field API Name:** `ssot__LearnerContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact person associated with the Person Academic Credential.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Person Academic Credential.

### QualifAwardedResultType

- **Field API Name:** `QualifAwardedResultType__c`
- **Data Type:** TEXT
- **Description:** Specifies the result or classification of the academic credential.

### ThesisTitleText

- **Field API Name:** `ThesisTitleText__c`
- **Data Type:** TEXT
- **Description:** The title of the thesis that's associated with the individual.
