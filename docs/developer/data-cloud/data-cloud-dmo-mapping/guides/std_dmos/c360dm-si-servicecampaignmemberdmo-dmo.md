---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ead81afc7dc267932f4ae6aef2cdc6569fcd5215554e603f51410d369a8261b1
title: Service Campaign Member DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-servicecampaignmemberdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-servicecampaignmemberdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f7f246612f957ff45227ff2bdc74ad8927b94f96ce33c9a6c0632f7fbdeb244
products:
  - Data 360
---
# Service Campaign Member DMO

Represents a member included in a service campaign and tracks their participation and completion details.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ServiceCampaignMember_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinalMessagingSessionId** has a FOREIGNKEY relationship with the [Messaging Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-messagingsessiondmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **RelatedServiceRequestId** has a FOREIGNKEY relationship with the [Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-servicerequestdmo-dmo.md) `Id` field.
- **ServiceCampaignId** has a FOREIGNKEY relationship with the [Service Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-servicecampaigndmo-dmo.md) `Id` field.


## Fields

- [ActivityCompletionDateTime](#activitycompletiondatetime)
- [ActivityStartDateTime](#activitystartdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompleteStepCount](#completestepcount)
- [CompletionCount](#completioncount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinalMessagingSessionId](#finalmessagingsessionid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsUserVisibilityPreferred](#isuservisibilitypreferred)
- [KQ_FinalMessagingSessionId](#kq_finalmessagingsessionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_RelatedServiceRequestId](#kq_relatedservicerequestid)
- [KQ_ServiceCampaignId](#kq_servicecampaignid)
- [RelatedServiceRequestId](#relatedservicerequestid)
- [ServiceCampaignId](#servicecampaignid)
- [ServiceCampaignMemberStatus](#servicecampaignmemberstatus)
- [TotalStepCount](#totalstepcount)

### ActivityCompletionDateTime

- **Field API Name:** `ActivityCompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the activity completion date time.

### ActivityStartDateTime

- **Field API Name:** `ActivityStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the activity start date time.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompleteStepCount

- **Field API Name:** `CompleteStepCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of complete steps for this record.

### CompletionCount

- **Field API Name:** `CompletionCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of completions for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FinalMessagingSessionId

- **Field API Name:** `FinalMessagingSessionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsUserVisibilityPreferred

- **Field API Name:** `IsUserVisibilityPreferred__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is user visibility preferred (true) or not (false).

### KQ_FinalMessagingSessionId

- **Field API Name:** `KQ_FinalMessagingSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinalMessagingSessionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_RelatedServiceRequestId

- **Field API Name:** `KQ_RelatedServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedServiceRequestId

### KQ_ServiceCampaignId

- **Field API Name:** `KQ_ServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceCampaignId

### RelatedServiceRequestId

- **Field API Name:** `RelatedServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceCampaignId

- **Field API Name:** `ServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceCampaignMemberStatus

- **Field API Name:** `ServiceCampaignMemberStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service campaign member status.

### TotalStepCount

- **Field API Name:** `TotalStepCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total steps for this record.
