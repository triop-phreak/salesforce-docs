---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbbbc2c59cdd4dd3a77318c10e843a7d68bbea3f5e5dc2bef5b4fb9dc6ef029b
title: Engagement Analysis Text Session DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysistextsessiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextsessiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27cdc36987b1d65aa94f4e541edab1adc62c7ac3ae0a9a2cd991d5167809735f
products:
  - Data 360
---
# Engagement Analysis Text Session DMO

## Object Properties

**Object API Name:** `ssot__EngagementAnalysisTextSession__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [SessionEndDateTime](#sessionenddatetime)
- [SessionStartDateTime](#sessionstartdatetime)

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
- **Description:** Required. A unique, system-generated identifier for this EngagementAnalysisTextSession record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SessionEndDateTime

- **Field API Name:** `ssot__SessionEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end of the session.

### SessionStartDateTime

- **Field API Name:** `ssot__SessionStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start of the session.
