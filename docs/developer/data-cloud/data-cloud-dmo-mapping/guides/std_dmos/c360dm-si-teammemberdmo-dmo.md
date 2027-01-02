---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c01fb904b6e93b210f0741d58ab2c7058070d34f978bcf1a38ba6181060912e6
title: Team Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-teammemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-teammemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08171de5f28daf29cd112f7b34ea7cb93a4c0571ee149783e45882c379a0584d
products:
  - Data 360
---
# Team Member DMO

## Object Properties

**Object API Name:** `ssot__TeamMember__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MemberId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **TeamId** has a FOREIGNKEY relationship with the [Team DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-teamdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_MemberId](#kq_memberid)
- [KQ_TeamId](#kq_teamid)
- [MemberId](#memberid)
- [MemberObjectName](#memberobjectname)
- [Role](#role)
- [StartDateTime](#startdatetime)
- [TeamId](#teamid)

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

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date of the team member.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this TeamMember record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the team member is active.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MemberId

- **Field API Name:** `KQ_MemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberId

### KQ_TeamId

- **Field API Name:** `KQ_TeamId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TeamId

### MemberId

- **Field API Name:** `ssot__MemberId__c`
- **Data Type:** TEXT
- **Description:** The ID of user or user group or account or contact who is part of the team.

### MemberObjectName

- **Field API Name:** `ssot__MemberObjectName__c`
- **Data Type:** TEXT
- **Description:** The object name of the Member field record id.

### Role

- **Field API Name:** `ssot__Role__c`
- **Data Type:** TEXT
- **Description:** The role of the member.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date of the team member.

### TeamId

- **Field API Name:** `ssot__TeamId__c`
- **Data Type:** TEXT
- **Description:** The team the member is associated with.
