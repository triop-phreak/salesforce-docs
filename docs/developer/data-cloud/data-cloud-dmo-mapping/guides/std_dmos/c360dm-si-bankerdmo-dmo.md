---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25ac380c58b4ab0b090ff2066a1e9af751c9a176b13c509df20bcd0718254803
title: Banker DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-bankerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bankerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32cec492753a3ee1121cfecaae7ceabdee540047047078458c08b169a2c5ae78
products:
  - Data 360
---
# Banker DMO

## Object Properties

**Object API Name:** `ssot__Banker__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BankerLevel](#bankerlevel)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentBranchId](#currentbranchid)
- [CurrentBranchStartDateTime](#currentbranchstartdatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalJobIdentifier](#externaljobidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ServiceResourceId](#serviceresourceid)
- [UserOrContactId](#userorcontactid)

### BankerLevel

- **Field API Name:** `ssot__BankerLevel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the banker level.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentBranchId

- **Field API Name:** `ssot__CurrentBranchId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CurrentBranchStartDateTime

- **Field API Name:** `ssot__CurrentBranchStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the current branch start date time.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### ExternalJobIdentifier

- **Field API Name:** `ssot__ExternalJobIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external job identifier.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** The primary name or label for this record.

### ServiceResourceId

- **Field API Name:** `ssot__ServiceResourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UserOrContactId

- **Field API Name:** `ssot__UserOrContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
