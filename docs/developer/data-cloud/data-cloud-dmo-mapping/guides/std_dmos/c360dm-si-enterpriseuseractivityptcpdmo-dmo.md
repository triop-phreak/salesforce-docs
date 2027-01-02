---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68a207e42e1aab7e750bd86e6fbb69c14de59ba35ed8be0fd1f5f9c03882538d
title: Enterprise User Activity Ptcp DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-enterpriseuseractivityptcpdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-enterpriseuseractivityptcpdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3fe65d61251b4ab87ce2625ea3feb3f43a2074bbf80a5b841b859591c8075c8
products:
  - Data 360
---
# Enterprise User Activity Ptcp DMO

Describes the participation and involvement of enterprise users with business assets.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EnterpriseUserActivityPtcp_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnterpriseUserId** has a FOREIGNKEY relationship with the [Enterprise User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entpuserdmo-dmo.md) `Id` field.
- **ActivityId** has a FOREIGNKEY relationship with the [Enterprise User Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-enterpriseuseractivitydmo-dmo.md) `Id` field.


## Fields

- [ActivityId](#activityid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnterpriseUserId](#enterpriseuserid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvolvementType](#involvementtype)
- [KQ_ActivityId](#kq_activityid)
- [KQ_EnterpriseUserId](#kq_enterpriseuserid)
- [KQ_Id](#kq_id)
- [Timestamp](#timestamp)

### ActivityId

- **Field API Name:** `ActivityId__c`
- **Data Type:** TEXT
- **Description:** Identifies the activity performed and is a foreign key to the EnterpriseUserActivity participation object.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** cdp_sys_record_currency

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** Data Source

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** Data Source Object

### EnterpriseUserId

- **Field API Name:** `EnterpriseUserId__c`
- **Data Type:** TEXT
- **Description:** Foreign Key to Enterprise User. Represents the primary employee to which an activity record relates.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Internal Organization

### InvolvementType

- **Field API Name:** `InvolvementType__c`
- **Data Type:** TEXT
- **Description:** Textual Identifier of the type of involvement the participant had with the activity.

### KQ_ActivityId

- **Field API Name:** `KQ_ActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityId

### KQ_EnterpriseUserId

- **Field API Name:** `KQ_EnterpriseUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnterpriseUserId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Timestamp

- **Field API Name:** `Timestamp__c`
- **Data Type:** DATETIME
- **Description:** Time when the activity was observed.
