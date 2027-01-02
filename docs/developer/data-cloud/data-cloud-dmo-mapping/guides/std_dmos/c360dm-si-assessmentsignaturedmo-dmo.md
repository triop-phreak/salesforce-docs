---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 863de15ae79b92044ac013a6c3d9be5b8510e503b02636eb3808921599186906
title: Assessment Signature DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentsignaturedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentsignaturedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4442ca31794134ca94194629223fd01514a43abfb87926336bde86b41c472235
products:
  - Data 360
---
# Assessment Signature DMO

## Object Properties

**Object API Name:** `ssot__AssessmentSignature__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.
- **SigneeId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **DigitalSignatureId** has a FOREIGNKEY relationship with the [Digital Signature DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalsignaturedmo-dmo.md) `Id` field.
- **SigneeObjectName** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **SigneeId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **SigneeObjectName** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AssessmentId](#assessmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalSignatureId](#digitalsignatureid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentId](#kq_assessmentid)
- [KQ_DigitalSignatureId](#kq_digitalsignatureid)
- [KQ_Id](#kq_id)
- [KQ_SigneeId](#kq_signeeid)
- [KQ_SigneeObjectName](#kq_signeeobjectname)
- [PlaceText](#placetext)
- [SignedByName](#signedbyname)
- [SignedDateTime](#signeddatetime)
- [SignedInitialText](#signedinitialtext)
- [SigneeId](#signeeid)
- [SigneeObjectName](#signeeobjectname)

### AssessmentId

- **Field API Name:** `ssot__AssessmentId__c`
- **Data Type:** TEXT
- **Description:** The assessment that's associated with the signature.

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

### DigitalSignatureId

- **Field API Name:** `ssot__DigitalSignatureId__c`
- **Data Type:** TEXT
- **Description:** The digital signature that's associated with the assessment signature record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssessmentSignature record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentId

- **Field API Name:** `KQ_AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentId

### KQ_DigitalSignatureId

- **Field API Name:** `KQ_DigitalSignatureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalSignatureId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SigneeId

- **Field API Name:** `KQ_SigneeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SigneeId

### KQ_SigneeObjectName

- **Field API Name:** `KQ_SigneeObjectName__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SigneeObjectName

### PlaceText

- **Field API Name:** `ssot__PlaceText__c`
- **Data Type:** TEXT
- **Description:** The location at the time of signature.

### SignedByName

- **Field API Name:** `ssot__SignedByName__c`
- **Data Type:** TEXT
- **Description:** The name of the individual who signed the assessment.

### SignedDateTime

- **Field API Name:** `ssot__SignedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of signature.

### SignedInitialText

- **Field API Name:** `ssot__SignedInitialText__c`
- **Data Type:** TEXT
- **Description:** The initial used when signing the assessment.

### SigneeId

- **Field API Name:** `ssot__SigneeId__c`
- **Data Type:** TEXT
- **Description:** The user or contact who signed the assessment.

### SigneeObjectName

- **Field API Name:** `ssot__SigneeObjectName__c`
- **Data Type:** TEXT
- **Description:** The name of the signeed object. For example, user, Accountcontact.
