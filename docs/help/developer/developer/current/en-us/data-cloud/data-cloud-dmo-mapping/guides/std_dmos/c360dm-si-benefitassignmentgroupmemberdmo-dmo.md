---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95eb65a10c85b71311f4d02eeb8748f2a6d348733612b374670a4943b37c97fa
title: Benefit Assignment Group Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitassignmentgroupmemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentgroupmemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e207efaafa3ddd78c1bd6a4f4a7080ea223ef933139fd80e9ed277508077ccf
products:
  - Data 360
---
# Benefit Assignment Group Member DMO

Represents a member who is eligible to benefit under a given benefit assignment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BenefitAssignmentGroupMember_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitAssignmentId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [Applicant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicantdmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.


## Fields

- [BenefitAssignmentId](#benefitassignmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [GroupMemberName](#groupmembername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [MemberId](#memberid)
- [MemberObject](#memberobject)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)
- [StartDateTime](#startdatetime)
- [Status](#status)

### BenefitAssignmentId

- **Field API Name:** `BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The benefit assignment record that this member is related to.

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

### EndDateTime

- **Field API Name:** `EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the benefit assignment ends.

### GroupMemberName

- **Field API Name:** `GroupMemberName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated name of the Benefit Assignment Group Member formatted as BAGM-{0000000000}.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique, system-generated 18-character primary key identifier.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MemberId

- **Field API Name:** `MemberId__c`
- **Data Type:** TEXT
- **Description:** The member receiving the assigned benefit.

### MemberObject

- **Field API Name:** `MemberObject__c`
- **Data Type:** TEXT
- **Description:** The API name of the object that the Member Id field references, indicating which entity type the member record is (for example, Applicant, Account, or Account Contact).

### RelatedRecordId

- **Field API Name:** `RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** The record from which this benefit assignment member is created, such as an application form.

### RelatedRecordObject

- **Field API Name:** `RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** The API name of the object that the Related Record Id field references, indicating the source record's entity type (for example, Application or Claim).

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the benefit assignment starts.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Indicates the status of the member's benefit assignment, such as Draft, Approved, or Lapsed.
