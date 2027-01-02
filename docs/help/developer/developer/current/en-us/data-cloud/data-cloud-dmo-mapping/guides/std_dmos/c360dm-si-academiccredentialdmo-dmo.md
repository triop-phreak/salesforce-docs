---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e3196f897bf0736e697b2a890f4882dac0b7369fa85f6feedb004b96d1ca604
title: Academic Credential DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academiccredentialdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academiccredentialdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e26625319e182b135e870bbfbcef439e847fd074b7b5608fb387e2b46fe96839
products:
  - Data 360
---
# Academic Credential DMO

## Object Properties

**Object API Name:** `ssot__AcademicCredential__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IssuerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AwardingBodyIdentifier](#awardingbodyidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FieldOfStudyPercent](#fieldofstudypercent)
- [FieldOfStudyType](#fieldofstudytype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuerId](#issuerid)
- [IttSpecializationText](#ittspecializationtext)
- [KQ_Id](#kq_id)
- [KQ_IssuerId](#kq_issuerid)
- [Name](#name)
- [QualificationCategory](#qualificationcategory)
- [Type](#type)

### AwardingBodyIdentifier

- **Field API Name:** `AwardingBodyIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the awarding body for the academic credential.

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

### FieldOfStudyPercent

- **Field API Name:** `FieldOfStudyPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the overall academic credential that's related to the field of study.

### FieldOfStudyType

- **Field API Name:** `FieldOfStudyType__c`
- **Data Type:** TEXT
- **Description:** The field of study that's associated with the academic credential.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AcademicCredential record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuerId

- **Field API Name:** `ssot__IssuerId__c`
- **Data Type:** TEXT
- **Description:** The Account of the issuer institution that's  associated with the Academic Credential.

### IttSpecializationText

- **Field API Name:** `IttSpecializationText__c`
- **Data Type:** TEXT
- **Description:** Identifies the Initial Teacher Training specialization that's associated with the academic credential.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuerId

- **Field API Name:** `KQ_IssuerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuerId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Academic Credential.

### QualificationCategory

- **Field API Name:** `QualificationCategory__c`
- **Data Type:** TEXT
- **Description:** Specifies the type and level of the qualification that's associated with the academic credential.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of the Academic Credential.
