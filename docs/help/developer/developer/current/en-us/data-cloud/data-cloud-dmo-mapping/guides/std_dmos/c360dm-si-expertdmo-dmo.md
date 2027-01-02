---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dc3ecd86f3dc879c78ae250160cb6d16d8939a9e445b1e9b1a56e52e30c8388
title: Expert DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-expertdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-expertdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e44e12297a2f4f92dc8d6f3cb9c1fc1c4e80b5e2130145335a4e10396af9a759
products:
  - Data 360
---
# Expert DMO

Each row represents the details of an expert who can speak or present at managed events. The expert details include status, evaluation status, and primary organization.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Expert_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PrimaryOrganizationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AdditionalInformationText](#additionalinformationtext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EvaluationStatus](#evaluationstatus)
- [ExpertName](#expertname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_PrimaryOrganizationId](#kq_primaryorganizationid)
- [PrimaryOrganizationId](#primaryorganizationid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [Status](#status)
- [Type](#type)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The person account of the expert who is external to the company.

### AdditionalInformationText

- **Field API Name:** `AdditionalInformationText__c`
- **Data Type:** TEXT
- **Description:** Additional information about the expert.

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

### EvaluationStatus

- **Field API Name:** `EvaluationStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the evaluation status of the expert. The evaluation can include processes such as background checks, compliance checks, and credentials.

### ExpertName

- **Field API Name:** `ExpertName__c`
- **Data Type:** TEXT
- **Description:** The name of the expert.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the expert is active.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PrimaryOrganizationId

- **Field API Name:** `KQ_PrimaryOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryOrganizationId

### PrimaryOrganizationId

- **Field API Name:** `PrimaryOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The account of the organization that the expert is primarily associated with.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the record in the external system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that generated the record.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the expert.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of expert.
