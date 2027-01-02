---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9c4b258d80728de9dc00d4608cac30397cba721dea37f5d0605b5816b79884f
title: Tax Account Notice Document DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxaccountnoticedocumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountnoticedocumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dc15130d6e5977b742eb3f62390afc7ef8d5a9f677e4f55e15ac4b3ee2e3dd2
products:
  - Data 360
---
# Tax Account Notice Document DMO

Junction entity that links a tax notice to supporting documents. Supports many-to-many associations between notices and documents.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxAccountNoticeDocument_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxAccountNoticeId** has a FOREIGNKEY relationship with the [Tax Account Notice DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountnoticedmo-dmo.md) `Id` field.
- **TaxDocumentId** has a FOREIGNKEY relationship with the [Tax Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdocumentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [TaxAccountNoticeId](#taxaccountnoticeid)
- [TaxDocumentId](#taxdocumentid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was created.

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
- **Description:** The unique ID for this junction record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### TaxAccountNoticeId

- **Field API Name:** `TaxAccountNoticeId__c`
- **Data Type:** TEXT
- **Description:** The tax account notice associated with this document.

### TaxDocumentId

- **Field API Name:** `TaxDocumentId__c`
- **Data Type:** TEXT
- **Description:** The tax document associated with this notice.
