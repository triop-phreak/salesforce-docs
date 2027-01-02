---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7359c073e5d3400ee8506d1ece76781bcfbba196e870701732cbd782353f1620
title: Acad Term Enrl Policy Rule Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-acadtermenrlpolicyrulelogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-acadtermenrlpolicyrulelogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6829b058247359159a97bfc9b94431d13a197ce02b3b8568b25e401f1269609e
products:
  - Data 360
---
# Acad Term Enrl Policy Rule Log DMO

Represents the log of the policy rule calculation runs for an academic term enrollment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AcadTermEnrlPolicyRuleLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **AcademicTermEnrollmentId** has a FOREIGNKEY relationship with the [Academic Term Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermenrollmentdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermEnrollmentId](#academictermenrollmentid)
- [AcademicTermId](#academictermid)
- [AcadTermEnrlPolicyRuleLogNm](#acadtermenrlpolicyrulelognm)
- [CalculatedDateTime](#calculateddatetime)
- [CalculatedNumericResultNumber](#calculatednumericresultnumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobIdentifier](#jobidentifier)
- [JobType](#jobtype)
- [KQ_AcademicTermEnrollmentId](#kq_academictermenrollmentid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_Id](#kq_id)
- [PublishedDateTime](#publisheddatetime)
- [Scope](#scope)
- [Status](#status)

### AcademicTermEnrollmentId

- **Field API Name:** `AcademicTermEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term Enrollment associated with the Academic Term Enrollment Policy Rule History.

### AcademicTermId

- **Field API Name:** `AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term associated with the Academic Term Enrollment Policy Rule History.

### AcadTermEnrlPolicyRuleLogNm

- **Field API Name:** `AcadTermEnrlPolicyRuleLogNm__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the Academic Term Enrollment Policy Rule History.

### CalculatedDateTime

- **Field API Name:** `CalculatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the result is calculated.

### CalculatedNumericResultNumber

- **Field API Name:** `CalculatedNumericResultNumber__c`
- **Data Type:** DOUBLE
- **Description:** The result that's calculated using the Policy Rule.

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobIdentifier

- **Field API Name:** `JobIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier for the job that calculates the result.

### JobType

- **Field API Name:** `JobType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of job that's run using the policy rule. Example values include Batch, One-off

### KQ_AcademicTermEnrollmentId

- **Field API Name:** `KQ_AcademicTermEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermEnrollmentId

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PublishedDateTime

- **Field API Name:** `PublishedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the result is published.

### Scope

- **Field API Name:** `Scope__c`
- **Data Type:** TEXT
- **Description:** Specifies the scope of the Academic Term Enrollment Policy Rule History. Example values include Term GPA, Registration Timeline, Holds

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the result is calculated or published. Example values include Calculated, Published
