---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53035ded4a07bb5d3066249529e2dce54a27e9473c8e6667cc3538817cf2c79e
title: Benefit Enrollment Request Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitenrollmentrequestmemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitenrollmentrequestmemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21f792bd1606eb93764def9849c992bf20c659c4b028e825d633b3a741a6119d
products:
  - Data 360
---
# Benefit Enrollment Request Member DMO

Represents an applicant, account, or account contact included in a benefit enrollment request as a potential beneficiary, whose eligibility for that requested benefit is evaluated during the application intake process.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__BenefitEnrollmentRequestMemberDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitEnrollmentRequestId** has a FOREIGNKEY relationship with the [Benefit Enrollment Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitenrollmentrequestdmo-dmo.md) `Id` field.
- **MemberApplicantId** has a FOREIGNKEY relationship with the [Applicant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicantdmo-dmo.md) `Id` field.
- **MemberAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MemberContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [BenefitEnrollmentRequestId](#benefitenrollmentrequestid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrollmentRequestMemberName](#enrollmentrequestmembername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [MemberAccountId](#memberaccountid)
- [MemberApplicantId](#memberapplicantid)
- [MemberContactId](#membercontactid)
- [MemberId](#memberid)
- [MemberObject](#memberobject)

### BenefitEnrollmentRequestId

- **Field API Name:** `std__BenefitEnrollmentRequestId__c`
- **Data Type:** TEXT
- **Description:** The benefit enrollment request for which this member is included as a potential beneficiary.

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

### EnrollmentRequestMemberName

- **Field API Name:** `std__EnrollmentRequestMemberName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the Benefit Enrollment Request Member formatted as BERM-{0000000000}.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** The unique, system-generated 18-character primary key identifier.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MemberAccountId

- **Field API Name:** `std__MemberAccountId__c`
- **Data Type:** TEXT
- **Description:** Monomorphic reference to the account who is a member.

### MemberApplicantId

- **Field API Name:** `std__MemberApplicantId__c`
- **Data Type:** TEXT
- **Description:** Monomorphic reference to the applicant who is a member.

### MemberContactId

- **Field API Name:** `std__MemberContactId__c`
- **Data Type:** TEXT
- **Description:** Monomorphic reference to the contact who is a member.

### MemberId

- **Field API Name:** `std__MemberId__c`
- **Data Type:** TEXT
- **Description:** The contact, account, or applicant eligible for the benefit associated with this enrollment request.

### MemberObject

- **Field API Name:** `std__MemberObject__c`
- **Data Type:** TEXT
- **Description:** The API name of the object that the Member Id field references, indicating which entity type the member record is (for example, Applicant, Account, or Account Contact).
