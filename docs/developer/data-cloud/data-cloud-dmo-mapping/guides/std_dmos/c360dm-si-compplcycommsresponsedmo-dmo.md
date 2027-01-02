---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65604b7237378027587b4c15c09f0ba100696cbe0e16ee87156bf1fba1d64424
title: Compliance Policy Comms Response DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compplcycommsresponsedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compplcycommsresponsedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 761386d825ef31efe011a291d6230f250fc0412f8eb8d24270119a51a4938bc2
products:
  - Data 360
---
# Compliance Policy Comms Response DMO

The record of policy acknowledgement. The system initially sets all records to false and updates them to true once a recipient acknowledges the communication, which helps to track compliance.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CompliancePolicyCommsResponse_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompliancePolicyCommId** has a FOREIGNKEY relationship with the [Compliance Policy Communication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicycommsdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RespondingUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompliancePolicyCommId](#compliancepolicycommid)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAcknowledged](#isacknowledged)
- [KQ_CompliancePolicyCommId](#kq_compliancepolicycommid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_RespondingUserId](#kq_respondinguserid)
- [PolicyCommResName](#policycommresname)
- [RespondingUserId](#respondinguserid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompliancePolicyCommId

- **Field API Name:** `CompliancePolicyCommId__c`
- **Data Type:** TEXT
- **Description:** The policy communication for which the response is received.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the response record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAcknowledged

- **Field API Name:** `IsAcknowledged__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the policy communication has been acknowledged by the recipient.

### KQ_CompliancePolicyCommId

- **Field API Name:** `KQ_CompliancePolicyCommId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CompliancePolicyCommId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RespondingUserId

- **Field API Name:** `KQ_RespondingUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RespondingUserId

### PolicyCommResName

- **Field API Name:** `PolicyCommResName__c`
- **Data Type:** TEXT
- **Description:** Name of the policy communication response.

### RespondingUserId

- **Field API Name:** `RespondingUserId__c`
- **Data Type:** TEXT
- **Description:** The user who responded to or acknowledged the policy communication.
