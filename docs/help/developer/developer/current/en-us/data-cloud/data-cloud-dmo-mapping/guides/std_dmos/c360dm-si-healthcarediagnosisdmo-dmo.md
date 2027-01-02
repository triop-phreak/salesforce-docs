---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d65561ce474a0a37162229cd1eb80316015fb655106edb89b32c10e35e11a71f
title: Healthcare Diagnosis DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcarediagnosisdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarediagnosisdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 566e04fd1a592dd2ba81a515dd2f92cfd13976fb26a289027b2f876da87674e9
products:
  - Data 360
---
# Healthcare Diagnosis DMO

## Object Properties

**Object API Name:** `ssot__HealthcareDiagnosis__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CategoryText](#categorytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeDescription](#codedescription)
- [CodeText](#codetext)
- [CodeTypeText](#codetypetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [EndDate](#enddate)
- [Gender](#gender)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsComplicationOrComorbidity](#iscomplicationorcomorbidity)
- [IsHospitalAcquiredCondition](#ishospitalacquiredcondition)
- [IsMajorComplicationOrComorbidity](#ismajorcomplicationorcomorbidity)
- [IsPresentOnAdmissionExempt](#ispresentonadmissionexempt)
- [IsPrimaryDiagnosis](#isprimarydiagnosis)
- [IsUnacceptablePrincipalDxIpAdmit](#isunacceptableprincipaldxipadmit)
- [KQ_Id](#kq_id)
- [Name](#name)

### CategoryText

- **Field API Name:** `ssot__CategoryText__c`
- **Data Type:** TEXT
- **Description:** Indicates the category for this diagnosis such as newborn, pediatric, maternity, or adult.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeDescription

- **Field API Name:** `ssot__CodeDescription__c`
- **Data Type:** TEXT
- **Description:** Description of the diagnosis code.

### CodeText

- **Field API Name:** `ssot__CodeText__c`
- **Data Type:** TEXT
- **Description:** The unique code for the healthcare diagnosis. Maximum size is 255 characters.

### CodeTypeText

- **Field API Name:** `ssot__CodeTypeText__c`
- **Data Type:** TEXT
- **Description:** Type of diagnosis code represented in the record such as ICD-9 or ICD-10.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDate

- **Field API Name:** `ssot__EffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date for the code.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date for the code.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** Whether this diagnosis is for males, females, or all genders.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareDiagnosis record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the diagnosis code is available for use.

### IsComplicationOrComorbidity

- **Field API Name:** `ssot__IsComplicationOrComorbidity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this diagnosis is used to represent a complication or comorbidity.

### IsHospitalAcquiredCondition

- **Field API Name:** `ssot__IsHospitalAcquiredCondition__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this diagnosis represents a condition acquired while in the hospital.

### IsMajorComplicationOrComorbidity

- **Field API Name:** `ssot__IsMajorComplicationOrComorbidity__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this diagnosis is used to represent a major complication or comorbidity.

### IsPresentOnAdmissionExempt

- **Field API Name:** `ssot__IsPresentOnAdmissionExempt__c`
- **Data Type:** BOOLEAN
- **Description:** Whether diagnosis code is exempt from the diagnosis present on admission requirement.

### IsPrimaryDiagnosis

- **Field API Name:** `ssot__IsPrimaryDiagnosis__c`
- **Data Type:** BOOLEAN
- **Description:** Whether diagnosis code can be used as primary diagnosis only, or can be used in any diagnosis sequence.

### IsUnacceptablePrincipalDxIpAdmit

- **Field API Name:** `ssot__IsUnacceptablePrincipalDxIpAdmit__c`
- **Data Type:** BOOLEAN
- **Description:** Whether diagnosis code is an unacceptable principal diagnosis for inpatient admission per Medicare Code Edits.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the code that displays in search and lookup fields. Salesforce recommends using the code along with the description to populate this field.
