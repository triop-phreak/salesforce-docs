---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16aa689c1d81a04282659531cdd9da0e23bc50fbe2bdda9e849bf5a906df4d5e
title: AI Agent Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-aiagentactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ce29695579b39df8ddee604f52e4ea1609cb24ca76c24c2a32d1672cae25130
products:
  - Data 360
---
# AI Agent Action DMO

A constructive action capable of accomplishing a subtask relevant to a topic. Example  - retrieve order status

## Object Properties

**Object API Name:** `ssot__AiAgentAction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [ExternalSourceId](#externalsourceid)
- [FunctionType](#functiontype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvocationTarget](#invocationtarget)
- [InvocationType](#invocationtype)
- [KQ_Id](#kq_id)
- [Label](#label)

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description explaining the general purpose and domain of the Gen AI Function Definition.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The developer name of the Ai Agent Action

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** External source id that can be used by invocation operations.

### FunctionType

- **Field API Name:** `FunctionType__c`
- **Data Type:** TEXT
- **Description:** Invocable action types that can be used by invocation operations. Replacement of Invocation Type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvocationTarget

- **Field API Name:** `InvocationTarget__c`
- **Data Type:** TEXT
- **Description:** Target invocation types that can be used by invocation operations.

### InvocationType

- **Field API Name:** `InvocationType__c`
- **Data Type:** TEXT
- **Description:** Invocable action types that can be used by invocation operations.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Label

- **Field API Name:** `ssot__Label__c`
- **Data Type:** TEXT
- **Description:** The label of the Gen AI Function Definition.
