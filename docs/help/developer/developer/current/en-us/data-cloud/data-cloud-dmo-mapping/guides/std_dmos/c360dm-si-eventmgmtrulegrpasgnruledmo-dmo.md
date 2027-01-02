---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2eb646a2e43902a6aff78e483ec4f24e1b087ce586d10ab517bfd5a5d703300
title: Event Mgmt Rule Grp Asgn Rule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-eventmgmtrulegrpasgnruledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtrulegrpasgnruledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebf79bac2146f667d8ffdf9df1ff27719962d699e2ade29552a1165a7cbe84cc
products:
  - Data 360
---
# Event Mgmt Rule Grp Asgn Rule DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EventMgmtRuleGrpAsgnRule_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EventMgmtRuleGroupId** has a FOREIGNKEY relationship with the [Event Mgmt Rule Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtrulegroupdmo-dmo.md) `Id` field.
- **EventMgmtRuleId** has a FOREIGNKEY relationship with the [Event Mgmt Rule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-eventmgmtruledmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [EventMgmtRuleGroupId](#eventmgmtrulegroupid)
- [EventMgmtRuleId](#eventmgmtruleid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EventMgmtRuleGroupId](#kq_eventmgmtrulegroupid)
- [KQ_EventMgmtRuleId](#kq_eventmgmtruleid)
- [KQ_Id](#kq_id)
- [StartDateTime](#startdatetime)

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
- **Description:** The date and time when the rule assignment expires and is no longer evaluated as part of the rule group.

### EventMgmtRuleGroupId

- **Field API Name:** `EventMgmtRuleGroupId__c`
- **Data Type:** TEXT
- **Description:** Specifies a collection of rules executed together in an event.

### EventMgmtRuleId

- **Field API Name:** `EventMgmtRuleId__c`
- **Data Type:** TEXT
- **Description:** Specifies a configurable compliance validation within a rule group.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EventMgmtRuleGroupId

- **Field API Name:** `KQ_EventMgmtRuleGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtRuleGroupId

### KQ_EventMgmtRuleId

- **Field API Name:** `KQ_EventMgmtRuleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EventMgmtRuleId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### StartDateTime

- **Field API Name:** `StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the rule assignment becomes effective within the rule group.
