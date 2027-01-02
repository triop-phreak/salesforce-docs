---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d4d0e7ab6783a22807346fd33633ea29806fe333bb017a5a7ece65b26c943eb
title: Account Plan Ptcp Stakeholder DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountplanptcpstakeholderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanptcpstakeholderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db2e59ccfc94249f0b1d359a76dd31ca9dd94fb6821f09e5cf3a85a76a2b784f
products:
  - Data 360
---
# Account Plan Ptcp Stakeholder DMO

Stores information about the account plan participant who collaborates with the account plan stakeholder for performing account plan tasks.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountPlanPtcpStakeholder_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountPlanParticipantId** has a FOREIGNKEY relationship with the [Account Plan Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanparticipantdmo-dmo.md) `Id` field.
- **AccountPlanStakeholderId** has a FOREIGNKEY relationship with the [Account Plan Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountplanparticipantdmo-dmo.md) `Id` field.


## Fields

- [AccountPlanParticipantId](#accountplanparticipantid)
- [AccountPlanStakeholderId](#accountplanstakeholderid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountPlanParticipantId](#kq_accountplanparticipantid)
- [KQ_AccountPlanStakeholderId](#kq_accountplanstakeholderid)
- [KQ_Id](#kq_id)
- [ParticipantName](#participantname)
- [StakeholderName](#stakeholdername)

### AccountPlanParticipantId

- **Field API Name:** `AccountPlanParticipantId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AccountPlanStakeholderId

- **Field API Name:** `AccountPlanStakeholderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountPlanParticipantId

- **Field API Name:** `KQ_AccountPlanParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanParticipantId

### KQ_AccountPlanStakeholderId

- **Field API Name:** `KQ_AccountPlanStakeholderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountPlanStakeholderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ParticipantName

- **Field API Name:** `ParticipantName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the participant name.

### StakeholderName

- **Field API Name:** `StakeholderName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the stakeholder name.
