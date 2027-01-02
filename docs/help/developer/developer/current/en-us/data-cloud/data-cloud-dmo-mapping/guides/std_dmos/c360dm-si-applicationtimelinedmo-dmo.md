---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d331f0a301cf6c77ed6f67c4e31015ff752424ee48194de3e150039ee803d703
title: Application Timeline DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationtimelinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtimelinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a327c98caa305249ccdb437455f53c1f5c85c4627dd810717d989ebe5ae92aa1
products:
  - Data 360
---
# Application Timeline DMO

## Object Properties

**Object API Name:** `ssot__ApplicationTimeline__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ApplicationCategory](#applicationcategory)
- [ApplicationCloseDate](#applicationclosedate)
- [ApplicationCloseDateTime](#applicationclosedatetime)
- [ApplicationOpenDate](#applicationopendate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionReleaseDate](#decisionreleasedate)
- [EarlyActionCloseDate](#earlyactionclosedate)
- [EarlyActionOpenDate](#earlyactionopendate)
- [EarlyApplicationCloseDate](#earlyapplicationclosedate)
- [EarlyApplicationOpenDate](#earlyapplicationopendate)
- [EarlyApplnDecisionRelDate](#earlyapplndecisionreldate)
- [GraduationApplnDeadlineDate](#graduationapplndeadlinedate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Type](#type)

### ApplicationCategory

- **Field API Name:** `ssot__ApplicationCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the application based on the admission decision period. Example values include Grant Application, Letter of Intent, Regular Decision.

### ApplicationCloseDate

- **Field API Name:** `ssot__ApplicationCloseDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date when domestic applicants can apply for admission.

### ApplicationCloseDateTime

- **Field API Name:** `ApplicationCloseDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the application closes for admission.

### ApplicationOpenDate

- **Field API Name:** `ssot__ApplicationOpenDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when applicants can start to apply for admission.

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

### DecisionReleaseDate

- **Field API Name:** `ssot__DecisionReleaseDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the application decision is announced.

### EarlyActionCloseDate

- **Field API Name:** `ssot__EarlyActionCloseDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date when applicants can apply for early action admission.

### EarlyActionOpenDate

- **Field API Name:** `ssot__EarlyActionOpenDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when applicants can start to apply for early action admission.

### EarlyApplicationCloseDate

- **Field API Name:** `ssot__EarlyApplicationCloseDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date when applicants can apply early for admission.

### EarlyApplicationOpenDate

- **Field API Name:** `ssot__EarlyApplicationOpenDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when applicants can start to apply early for admission.

### EarlyApplnDecisionRelDate

- **Field API Name:** `ssot__EarlyApplnDecisionRelDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the application decision for early applicants is announced.

### GraduationApplnDeadlineDate

- **Field API Name:** `ssot__GraduationApplnDeadlineDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date for the students to apply for graduation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ApplicationTimeline record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Application Timeline.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of application timeline.
