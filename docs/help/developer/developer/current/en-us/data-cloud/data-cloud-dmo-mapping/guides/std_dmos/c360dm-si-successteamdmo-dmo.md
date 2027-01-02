---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dfd422fe3b310930df8ac0c3bc46dd82a9a7520e68622594aedc809bc4fa824
title: Success Team DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-successteamdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-successteamdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1719034c4cbba69480ece5ec311107c2fd9374b2f6dc41c1bcd6dd3ed0638aa
products:
  - Data 360
---
# Success Team DMO

## Object Properties

**Object API Name:** `ssot__SuccessTeam__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [CanSelfSchedule](#canselfschedule)
- [CaseRecordType](#caserecordtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultUnassignedCaseTeamText](#defaultunassignedcaseteamtext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ResourceAssignmentType](#resourceassignmenttype)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The Account associated with the related predefined case team in this Success Team.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The Account associated with the related predefined case team in this Success Team.

### CanSelfSchedule

- **Field API Name:** `ssot__CanSelfSchedule__c`
- **Data Type:** BOOLEAN
- **Description:** Contacts can schedule with this case team through Experience Cloud.

### CaseRecordType

- **Field API Name:** `ssot__CaseRecordType__c`
- **Data Type:** TEXT
- **Description:** The Case Record Type assigned to this Success Team.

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

### DefaultUnassignedCaseTeamText

- **Field API Name:** `ssot__DefaultUnassignedCaseTeamText__c`
- **Data Type:** TEXT
- **Description:** The Case Team Template that represents the default unassigned case team.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SuccessTeam record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies if this record is active or not.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Success Team.

### ResourceAssignmentType

- **Field API Name:** `ssot__ResourceAssignmentType__c`
- **Data Type:** TEXT
- **Description:** The type of resource assignment for appointment scheduling.
