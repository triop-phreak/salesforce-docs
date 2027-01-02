---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8cfefcdeb3a4fbaadaf9eb177e86000cb5e769ce370f02df01de10abf2e6201
title: Benefit Enrollment Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitenrollmentrequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitenrollmentrequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3d93abc65561898beeecbbac492520df427e3e8753f1179341e580a7dd5ade
products:
  - Data 360
---
# Benefit Enrollment Request DMO

Represents a request to enroll in a specific benefit during the application intake process, capturing the source application record and the benefit-level eligibility outcome and amount determined during evaluation.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__BenefitEnrollmentRequestDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitId** has a FOREIGNKEY relationship with the [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.md) `Id` field.
- **RelatedRecordApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.


## Fields

- [BenefitId](#benefitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EligibilityStatus](#eligibilitystatus)
- [EligibleAmt](#eligibleamt)
- [EnrollmentRequestName](#enrollmentrequestname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [RelatedRecordApplicationId](#relatedrecordapplicationid)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)

### BenefitId

- **Field API Name:** `std__BenefitId__c`
- **Data Type:** TEXT
- **Description:** The benefit being requested and evaluated.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EligibilityStatus

- **Field API Name:** `std__EligibilityStatus__c`
- **Data Type:** TEXT
- **Description:** The eligibility outcome determined for this benefit enrollment request.

### EligibleAmt

- **Field API Name:** `std__EligibleAmt__c`
- **Data Type:** CURRENCY
- **Description:** The amount determined as eligible for this benefit enrollment request.

### EnrollmentRequestName

- **Field API Name:** `std__EnrollmentRequestName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the Benefit Enrollment Request formatted as BER-{0000000000}.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** The unique, system-generated 18-character primary key identifier.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedRecordApplicationId

- **Field API Name:** `std__RelatedRecordApplicationId__c`
- **Data Type:** TEXT
- **Description:** Monomorphic reference to Application for Related Record.

### RelatedRecordId

- **Field API Name:** `std__RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** The source record from which this benefit enrollment request originated.

### RelatedRecordObject

- **Field API Name:** `std__RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** The API name of the object that the Related Record Id field references, indicating the source record's entity type (for example, Application).
