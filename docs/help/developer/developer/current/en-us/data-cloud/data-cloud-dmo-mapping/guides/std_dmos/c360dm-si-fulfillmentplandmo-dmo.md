---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3de6ba8e3a190e430e2ca0a6c5e07a0b029a47f4bf281c2f0ecf238868a43fd
title: Fulfillment Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d225da5e28f08c0f8e750ab1947bc220f77ac6b20c7fb522cab23bae3d58c4d7
products:
  - Data 360
---
# Fulfillment Plan DMO

A plan that orchestrates the fulfillment of a source record, such as an order. A Fulfillment Plan contains the Fulfillment Steps, their dependencies, and the overall state, priority, and actual start and completion times.

## Object Properties

**Object API Name:** `ssot__FulfillmentPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActualCompletionDateTime](#actualcompletiondatetime)
- [ActualStartDateTime](#actualstartdatetime)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Priority](#priority)
- [SourceId](#sourceid)
- [SourceObject](#sourceobject)
- [State](#state)
- [UsageType](#usagetype)

### ActualCompletionDateTime

- **Field API Name:** `ActualCompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the Fulfillment Plan completed.

### ActualStartDateTime

- **Field API Name:** `ActualStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the Fulfillment Plan first started.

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
- **Description:** Required. A unique, system-generated identifier for this FulfillmentPlan record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Priority

- **Field API Name:** `Priority__c`
- **Data Type:** TEXT
- **Description:** The priority of the Fulfillment Plan.

### SourceId

- **Field API Name:** `ssot__SourceId__c`
- **Data Type:** TEXT
- **Description:** The record id of the source of the Fulfillment Plan. This is used if there is one source for a Fulfillment Plan. If there are many sources, only one of the Id is populated here.

### SourceObject

- **Field API Name:** `ssot__SourceObject__c`
- **Data Type:** TEXT
- **Description:** The source of the Fulfillment Plan.

### State

- **Field API Name:** `ssot__State__c`
- **Data Type:** TEXT
- **Description:** The state of the Fulfillment Plan. For example, In Progress or Completed.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The business vertical that uses Fulfillment Orchestration. For example, Financial Services Cloud.
