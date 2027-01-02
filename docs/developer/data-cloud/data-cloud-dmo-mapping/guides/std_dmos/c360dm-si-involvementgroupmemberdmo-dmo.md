---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab256cdb813f5b49c59f0982095dc94ff7079c505433d5a4470dfe712823faed
title: Involvement Group Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-involvementgroupmemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-involvementgroupmemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed92d7ad1dc1a2a849dee79fc58e10099fb79a5eefe4d62a94d08a198cc79fac
products:
  - Data 360
---
# Involvement Group Member DMO

Represents a member in an institution's involvement group.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `InvolvementGroupMember_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **InvolvementGroupId** has a FOREIGNKEY relationship with the [Involvement Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-involvementgroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvolvementGroupId](#involvementgroupid)
- [InvolvementGroupMemberName](#involvementgroupmembername)
- [InvolvementLevel](#involvementlevel)
- [IsActive](#isactive)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_InvolvementGroupId](#kq_involvementgroupid)
- [RelatedToId](#relatedtoid)
- [RelatedToObject](#relatedtoobject)
- [Role](#role)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the involvement group member.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the involvement group member.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the member left the involvement group.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvolvementGroupId

- **Field API Name:** `InvolvementGroupId__c`
- **Data Type:** TEXT
- **Description:** The involvement group associated with the involvement group member.

### InvolvementGroupMemberName

- **Field API Name:** `InvolvementGroupMemberName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the involvement group member.

### InvolvementLevel

- **Field API Name:** `InvolvementLevel__c`
- **Data Type:** TEXT
- **Description:** Specifies the member's level of involvement in the involvement group. Example values include High, Middle, Low

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the member is active in the involvement group (true) or not (false).

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InvolvementGroupId

- **Field API Name:** `KQ_InvolvementGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InvolvementGroupId

### RelatedToId

- **Field API Name:** `RelatedToId__c`
- **Data Type:** TEXT
- **Description:** The resource related to the involvement group member.

### RelatedToObject

- **Field API Name:** `RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** The related record's object associated with the involvement group member.

### Role

- **Field API Name:** `Role__c`
- **Data Type:** TEXT
- **Description:** The role of the member in the involvement group. Example values include Group Head, Group Chair, Group Member

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the member joined the involvement group.
