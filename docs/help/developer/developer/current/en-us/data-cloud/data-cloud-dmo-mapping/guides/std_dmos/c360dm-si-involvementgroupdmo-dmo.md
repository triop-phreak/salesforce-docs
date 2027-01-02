---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af381c9c115edc842bf5176aab8a784a96823d38914328706ba7945e1fa0deb4
title: Involvement Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-involvementgroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-involvementgroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79dbab65fc2653cc5b44bd55ea05cece6bee3ffba28a9cb591cf240b822330f6
products:
  - Data 360
---
# Involvement Group DMO

Represents information about an Involvement Group.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `InvolvementGroup_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CoachId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LeaderId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **SupervisorId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [ActivitySeason](#activityseason)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoachId](#coachid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FoundingDate](#foundingdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvolvementGroupName](#involvementgroupname)
- [IsSelfEnrollment](#isselfenrollment)
- [IsSponsored](#issponsored)
- [KQ_CoachId](#kq_coachid)
- [KQ_Id](#kq_id)
- [KQ_LeaderId](#kq_leaderid)
- [KQ_LocationId](#kq_locationid)
- [KQ_SupervisorId](#kq_supervisorid)
- [LeaderId](#leaderid)
- [LeaderRole](#leaderrole)
- [LocationId](#locationid)
- [MaximumMemberCount](#maximummembercount)
- [Mode](#mode)
- [Status](#status)
- [SupervisorId](#supervisorid)
- [Type](#type)
- [WebsiteUrl](#websiteurl)

### ActivitySeason

- **Field API Name:** `ActivitySeason__c`
- **Data Type:** TEXT
- **Description:** Specifies the season in which the involvement group is active. Example values include Fall, Spring

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of the involvement group. Example values include Academic, Professional Development, Recreational, Leadership, Wellness

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoachId

- **Field API Name:** `CoachId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the coach of the involvement group.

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
- **Description:** The description of the involvement group.

### FoundingDate

- **Field API Name:** `FoundingDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the involvement group was founded.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvolvementGroupName

- **Field API Name:** `InvolvementGroupName__c`
- **Data Type:** TEXT
- **Description:** The name of the involvement group.

### IsSelfEnrollment

- **Field API Name:** `IsSelfEnrollment__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether self enrollment is allowed in the involvement group (true) or not (false).

### IsSponsored

- **Field API Name:** `IsSponsored__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the involvement group is sponsored (true) or not (false).

### KQ_CoachId

- **Field API Name:** `KQ_CoachId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CoachId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LeaderId

- **Field API Name:** `KQ_LeaderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeaderId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_SupervisorId

- **Field API Name:** `KQ_SupervisorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupervisorId

### LeaderId

- **Field API Name:** `LeaderId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the leader of the involvement group.

### LeaderRole

- **Field API Name:** `LeaderRole__c`
- **Data Type:** TEXT
- **Description:** Specifies the role of the leader in the involvement group. Example values include Captain, President, Secretary

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** The location associated with the involvement group.

### MaximumMemberCount

- **Field API Name:** `MaximumMemberCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of members allowed in the involvement group.

### Mode

- **Field API Name:** `Mode__c`
- **Data Type:** TEXT
- **Description:** Specifies the mode in which the involvement group operates. Example values include Online, Offline, Hybrid

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the current status of involvement group. Example values include Active, Inactive, Pending

### SupervisorId

- **Field API Name:** `SupervisorId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the supervisor of the involvement group.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the involvement group. Example values include Club,Athletics

### WebsiteUrl

- **Field API Name:** `WebsiteUrl__c`
- **Data Type:** URL
- **Description:** The website URL of the involvement group.
