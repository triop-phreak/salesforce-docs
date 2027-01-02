---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 804fc5cd46de2fcdffbdf693b267f985cdd41453b681978bdd98befaa78ae86d
title: Care Program Eligibility Rule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogrameligibilityruledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogrameligibilityruledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70e4a741ab2013676d90640c4f0e5c9ec8792ca9dea9596fb30798e413a7f840
products:
  - Data 360
---
# Care Program Eligibility Rule DMO

## Object Properties

**Object API Name:** `ssot__CareProgramEligibilityRule__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnrollmentEligibilityCriteriaId** has a FOREIGNKEY relationship with the [Enrollment Eligibility Criteria DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-enrollmenteligibilitycriteriadmo-dmo.md) `Id` field.
- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.


## Fields

- [CareProgramEligibilityRuleStatus](#careprogrameligibilityrulestatus)
- [CareProgramId](#careprogramid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrollmentEligibilityCriteriaId](#enrollmenteligibilitycriteriaid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_EnrollmentEligibilityCriteriaId](#kq_enrollmenteligibilitycriteriaid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [Type](#type)

### CareProgramEligibilityRuleStatus

- **Field API Name:** `ssot__CareProgramEligibilityRuleStatus__c`
- **Data Type:** TEXT
- **Description:** Defines whether the eligibility rule is in force or not.

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Represents a set of activities, such as therapy, financial assistance, education, wellness, or a fitness plan, offered to participants by a healthcare provider, life sciences organization, employer or insurer.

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

### EnrollmentEligibilityCriteriaId

- **Field API Name:** `ssot__EnrollmentEligibilityCriteriaId__c`
- **Data Type:** TEXT
- **Description:** Criteria that define patient enrollment eligibility for a care program.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramEligibilityRule record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_EnrollmentEligibilityCriteriaId

- **Field API Name:** `KQ_EnrollmentEligibilityCriteriaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnrollmentEligibilityCriteriaId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the eligibility rule.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the system from which the request was sourced.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** System from which this request was sourced.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of the eligibility Rule. For example, Inclusion Rule, Exclusion Rule, Age Rule.
