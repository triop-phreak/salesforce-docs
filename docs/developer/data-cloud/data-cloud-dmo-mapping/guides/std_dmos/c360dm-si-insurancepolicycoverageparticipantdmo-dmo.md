---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 734b61f6873712c35ce06e4a14fdc36c3f75c0c09cd7e73dcbb8d5173998bfdd
title: Insurance Policy Coverage Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-insurancepolicycoverageparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicycoverageparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a075e7b1634c75ff95cf515a056dc95bea3ea2b1fc1b062017179ae1cd4f080
products:
  - Data 360
---
# Insurance Policy Coverage Participant DMO

## Object Properties

**Object API Name:** `ssot__InsurancePolicyCoverageParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InsurancePolicyCoverageId](#insurancepolicycoverageid)
- [InsurancePolicyParticipantId](#insurancepolicyparticipantid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InsurancePolicyCoverageParticipant record. Maximum size is 15 characters.

### InsurancePolicyCoverageId

- **Field API Name:** `ssot__InsurancePolicyCoverageId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Insurance Policy Coverage.

### InsurancePolicyParticipantId

- **Field API Name:** `ssot__InsurancePolicyParticipantId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Insurance Policy Participant.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Insurance Policy member asset record.
