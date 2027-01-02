---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e829797ec5bf8c97b0ec748387ae83e8f5fc68af6181ff6a5f0062a7d9c31db3
title: Person Education DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personeducationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personeducationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72ba5c07e1db93d0ad42439ac51ccc475af2fc65bf3581d71fb7ce5be744306a
products:
  - Data 360
---
# Person Education DMO

## Object Properties

**Object API Name:** `ssot__PersonEducation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InstitutionAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClassRankReportingFormat](#classrankreportingformat)
- [ClassRankText](#classranktext)
- [ClassRankWeightingType](#classrankweightingtype)
- [CommentText](#commenttext)
- [CompletionDate](#completiondate)
- [CumulativeGpaNumber](#cumulativegpanumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EducationLevel](#educationlevel)
- [EducationName](#educationname)
- [EndDate](#enddate)
- [FieldOfStudyType](#fieldofstudytype)
- [GpaScaleNumber](#gpascalenumber)
- [GpaWeightingType](#gpaweightingtype)
- [GraduationClassSizeCount](#graduationclasssizecount)
- [GraduationDate](#graduationdate)
- [Id](#id)
- [Identifier](#identifier)
- [IdentifierIssuerName](#identifierissuername)
- [IndividualId](#individualid)
- [InstitutionAccountId](#institutionaccountid)
- [InstitutionName](#institutionname)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_InstitutionAccountId](#kq_institutionaccountid)
- [PersonEducationStatus](#personeducationstatus)
- [PersonEducationVerificationStatus](#personeducationverificationstatus)
- [QualificationTypeIdentifier](#qualificationtypeidentifier)
- [SchoolDaysMissedNumber](#schooldaysmissednumber)
- [StartDate](#startdate)
- [ValidFromDate](#validfromdate)
- [ValidToDate](#validtodate)
- [VerifiedOnDate](#verifiedondate)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The Account associated with the Person Education.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClassRankReportingFormat

- **Field API Name:** `ssot__ClassRankReportingFormat__c`
- **Data Type:** TEXT
- **Description:** The class rank reporting format followed by the institution to report the applicant's performance.

### ClassRankText

- **Field API Name:** `ssot__ClassRankText__c`
- **Data Type:** TEXT
- **Description:** The measure of the applicant's academic performance compared to the other students in their class. This rank is based on the class rank reporting format that's followed by the institute, such as a number or percentage.

### ClassRankWeightingType

- **Field API Name:** `ssot__ClassRankWeightingType__c`
- **Data Type:** TEXT
- **Description:** The GPA weighting type that's used to calculate the applicant's class rank.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** The description about the education of the person.

### CompletionDate

- **Field API Name:** `ssot__CompletionDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this credential was earned or completed.

### CumulativeGpaNumber

- **Field API Name:** `ssot__CumulativeGpaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The grade point average of all the grades earned by an applicant in all the semesters or terms.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EducationLevel

- **Field API Name:** `ssot__EducationLevel__c`
- **Data Type:** TEXT
- **Description:** Indicates the education level of the education.

### EducationName

- **Field API Name:** `ssot__EducationName__c`
- **Data Type:** TEXT
- **Description:** Required. The name of the education for the person education. Maximum size is 255 characters.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date that the applicant left the educational institution.

### FieldOfStudyType

- **Field API Name:** `FieldOfStudyType__c`
- **Data Type:** TEXT
- **Description:** Specifies the field of study that's associated with the learner's qualification when entering an academic program.

### GpaScaleNumber

- **Field API Name:** `ssot__GpaScaleNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scale used when calculating the applicant's grade point average.

### GpaWeightingType

- **Field API Name:** `ssot__GpaWeightingType__c`
- **Data Type:** TEXT
- **Description:** The type of weightage given to the applicant's grades when calculating their grade point average.

### GraduationClassSizeCount

- **Field API Name:** `ssot__GraduationClassSizeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of students who graduated from the same school, in the same academic year, as the applicant.

### GraduationDate

- **Field API Name:** `ssot__GraduationDate__c`
- **Data Type:** DATEONLY
- **Description:** When did person graduate from this education.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonEducation record. Maximum size is 36 characters.

### Identifier

- **Field API Name:** `ssot__Identifier__c`
- **Data Type:** TEXT
- **Description:** Identifier of the education or credential.

### IdentifierIssuerName

- **Field API Name:** `ssot__IdentifierIssuerName__c`
- **Data Type:** TEXT
- **Description:** Name of the organization or body that's sued the credential.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to party that have this education.

### InstitutionAccountId

- **Field API Name:** `ssot__InstitutionAccountId__c`
- **Data Type:** TEXT
- **Description:** The Account of the educational institution that the applicant attended.

### InstitutionName

- **Field API Name:** `ssot__InstitutionName__c`
- **Data Type:** TEXT
- **Description:** Name of instituation where education was given.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_InstitutionAccountId

- **Field API Name:** `KQ_InstitutionAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InstitutionAccountId

### PersonEducationStatus

- **Field API Name:** `ssot__PersonEducationStatus__c`
- **Data Type:** TEXT
- **Description:** The person education status. For example, Inactive, Revoked, Draft, Verified.

### PersonEducationVerificationStatus

- **Field API Name:** `ssot__PersonEducationVerificationStatus__c`
- **Data Type:** TEXT
- **Description:** The person education verification status. Ex : Authorized, Not Verified, Accepted, Rejected, Waived.

### QualificationTypeIdentifier

- **Field API Name:** `QualificationTypeIdentifier__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of qualification that the learner has when entering an academic program.

### SchoolDaysMissedNumber

- **Field API Name:** `ssot__SchoolDaysMissedNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of days the student did not attend or was counted as not present.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when applicant starts the education.

### ValidFromDate

- **Field API Name:** `ssot__ValidFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this credential is valid.

### ValidToDate

- **Field API Name:** `ssot__ValidToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date untill which this credential is valid.

### VerifiedOnDate

- **Field API Name:** `ssot__VerifiedOnDate__c`
- **Data Type:** DATEONLY
- **Description:** Date on which the credential was verified.
