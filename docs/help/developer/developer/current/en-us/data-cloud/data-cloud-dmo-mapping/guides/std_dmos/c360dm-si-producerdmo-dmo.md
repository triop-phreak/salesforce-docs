---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deabde588cb078e464faead13992fc0a3164c53599bd7d93bbbbce19703f7e61
title: Producer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-producerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-producerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d35578a72b9cc4150003b297b21bfd4a376b969916b603e8d3e509fa5442f90
products:
  - Data 360
---
# Producer DMO

## Object Properties

**Object API Name:** `ssot__Producer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProducerReferenceId](#producerreferenceid)
- [ProducerReferenceObject](#producerreferenceobject)
- [ProducerType](#producertype)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the account of the agency.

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
- **Description:** Required. A unique, system-generated identifier for this Producer record. Maximum size is 15 characters.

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
- **Description:** Name of the agent or agency.

### ProducerReferenceId

- **Field API Name:** `ssot__ProducerReferenceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the user or contact record for the producer. If the producer is an Internal employee, it is User.

### ProducerReferenceObject

- **Field API Name:** `ssot__ProducerReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the producer reference object Ex- AccountContact, User.

### ProducerType

- **Field API Name:** `ssot__ProducerType__c`
- **Data Type:** TEXT
- **Description:** The type of the producer. For example, Agent, Agency.
