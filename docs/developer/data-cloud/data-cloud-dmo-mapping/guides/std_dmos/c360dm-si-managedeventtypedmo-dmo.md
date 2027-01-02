---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14c70142142eda5721ae478349d5ed19e8032d231ed5c3a16c397394b4bf08df
title: Managed Event Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddd3882095d043448e18006121557d30ea5501a00329dab0c4c0b2b6fc49fabf
products:
  - Data 360
---
# Managed Event Type DMO

## Object Properties

**Object API Name:** `ssot__ManagedEventType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [Subcategory](#subcategory)

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The Type field in a Managed Event specifies the nature or category of the event, such as Networking,  Workshop,  Seminar,  or Conference' or 'Sports Match.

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
- **Description:** Required. A unique, system-generated identifier for this ManagedEventType record. Maximum size is 15 characters.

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
- **Description:** This field captures the title or name of the managed event:  Possible values inclue: Consolidated eg Name - Strategy & Innovation Advisory Sessions Category - Engagement & Consultation Meetings.

### Subcategory

- **Field API Name:** `ssot__Subcategory__c`
- **Data Type:** TEXT
- **Description:** The SubType field in a Managed Event provides a more detailed categorization within the primary event type, such as Roundtable Discussion,  Panel Discussion,  or Fireside Chat for a seminar.
