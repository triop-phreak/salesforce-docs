---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e202e974a1f6ce7cf740bd1bdf71f540f784c89644e5b4bdd9979e3f3a45e403
title: Compliance Policy Comms Recipient DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-compplcycommsrecipientdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compplcycommsrecipientdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d562bafc22f081e422152df8a3c9e8962f97f8b779ec24ac29ba76c0f865645d
products:
  - Data 360
---
# Compliance Policy Comms Recipient DMO

The user or recipient who receives the policy communication. It identifies the individual users or groups who are participants in the policy announcement.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CompliancePolicyCommsRecipient_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CompliancePolicyCommId** has a FOREIGNKEY relationship with the [Compliance Policy Communication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-compliancepolicycommsdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PolicyRecipientId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PolicyRecipientId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompliancePolicyCommId](#compliancepolicycommid)
- [CreatedById](#createdbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CompliancePolicyCommId](#kq_compliancepolicycommid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_PolicyRecipientId](#kq_policyrecipientid)
- [PolicyCommRecName](#policycommrecname)
- [PolicyRecipientId](#policyrecipientid)
- [RecipientObjectText](#recipientobjecttext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompliancePolicyCommId

- **Field API Name:** `CompliancePolicyCommId__c`
- **Data Type:** TEXT
- **Description:** The policy communication that the recipient received.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the compliance policy communication recipient.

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

### KQ_PolicyRecipientId

- **Field API Name:** `KQ_PolicyRecipientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PolicyRecipientId

### PolicyCommRecName

- **Field API Name:** `PolicyCommRecName__c`
- **Data Type:** TEXT
- **Description:** Name of the policy communication recipient.

### PolicyRecipientId

- **Field API Name:** `PolicyRecipientId__c`
- **Data Type:** TEXT
- **Description:** Recipient of the policy communication. Reference to User or UserGroup.

### RecipientObjectText

- **Field API Name:** `RecipientObjectText__c`
- **Data Type:** TEXT
- **Description:** The type of recipient. For example, User, UserGroup.
