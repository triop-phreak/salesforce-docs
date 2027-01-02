---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0c2241bf49020557923b5953bf30bddb946bd70ee95a8ba755eb1278184ed1a
title: Event Mgmt Appvl Item Rule Grp DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-eventmgmtappvlitemrulegrpdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtappvlitemrulegrpdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63181ed68c2ee257d2c97c6ddaeff1be93c3cf80ddb7aa116447e0ba81a9c2ea
products:
  - Data 360
---
# Event Mgmt Appvl Item Rule Grp DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EventMgmtAppvlItemRuleGrp_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EventMgmtRuleGroupId** has a FOREIGNKEY relationship with the [Event Mgmt Rule Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtrulegroupdmo-dmo.md) `Id` field.
- **EventMgmtStatusId** has a FOREIGNKEY relationship with the [Event Mgmt Status DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtstatusdmo-dmo.md) `Id` field.


## Fields

- [ApprovalRequestVerNumber](#approvalrequestvernumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EventMgmtRuleGroupId](#eventmgmtrulegroupid)
- [EventMgmtStatusId](#eventmgmtstatusid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsValidationPassed](#isvalidationpassed)
- [KQ_EventMgmtRuleGroupId](#kq_eventmgmtrulegroupid)
- [KQ_EventMgmtStatusId](#kq_eventmgmtstatusid)
- [KQ_Id](#kq_id)
- [ValidationSummaryText](#validationsummarytext)

### ApprovalRequestVerNumber

- **Field API Name:** `ApprovalRequestVerNumber__c`
- **Data Type:** DOUBLE
- **Description:** The submission version number that tracks how many times an approval request has been resubmitted for the current Event Management status.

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

### EventMgmtRuleGroupId

- **Field API Name:** `EventMgmtRuleGroupId__c`
- **Data Type:** TEXT
- **Description:** Specifies the rule group associated with each approval stage of the event.

### EventMgmtStatusId

- **Field API Name:** `EventMgmtStatusId__c`
- **Data Type:** TEXT
- **Description:** The status of the managed event at the time the approval request is created.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the event management approval item rule group record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsValidationPassed

- **Field API Name:** `IsValidationPassed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates if the rule group has passed (true) or not (false).

### KQ_EventMgmtRuleGroupId

- **Field API Name:** `KQ_EventMgmtRuleGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtRuleGroupId

### KQ_EventMgmtStatusId

- **Field API Name:** `KQ_EventMgmtStatusId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtStatusId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ValidationSummaryText

- **Field API Name:** `ValidationSummaryText__c`
- **Data Type:** TEXT
- **Description:** Summary of the outcome of rule group execution.
