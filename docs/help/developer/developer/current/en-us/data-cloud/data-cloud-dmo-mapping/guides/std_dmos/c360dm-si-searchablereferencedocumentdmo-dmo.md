---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811c53d30931f6c8510c33d26c2f36dedec11716f9bb8412fbf7b1087ce9951f
title: Searchable Reference Document DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-searchablereferencedocumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-searchablereferencedocumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35134f5c86450475ba0944f71dfc7bfe14638b1ff8379b0d3006685b3944c8db
products:
  - Data 360
---
# Searchable Reference Document DMO

## Object Properties

**Object API Name:** `ssot__SearchableReferenceDocument__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContentDocumentId** has a FOREIGNKEY relationship with the [Content Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentDocumentId](#contentdocumentid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclosureTypeId](#disclosuretypeid)
- [Id](#id)
- [IndexStatus](#indexstatus)
- [IndexStatusReasonText](#indexstatusreasontext)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ContentDocumentId](#kq_contentdocumentid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ReportingYear](#reportingyear)
- [UsageType](#usagetype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentDocumentId

- **Field API Name:** `ssot__ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** The content document that's indexed and made available for search.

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
- **Description:** The description of the received document.

### DisclosureTypeId

- **Field API Name:** `DisclosureTypeId__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of disclosure.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SearchableReferenceDocument record. Maximum size is 15 characters.

### IndexStatus

- **Field API Name:** `ssot__IndexStatus__c`
- **Data Type:** TEXT
- **Description:** The status of indexing. Ex-Ready for Index, NotStartedInProgress, Failed, Success.

### IndexStatusReasonText

- **Field API Name:** `ssot__IndexStatusReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason for the status of indexing.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContentDocumentId

- **Field API Name:** `KQ_ContentDocumentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentDocumentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the referenced document.

### ReportingYear

- **Field API Name:** `ssot__ReportingYear__c`
- **Data Type:** TEXT
- **Description:** The year in which the disclosure document was uploaded.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The type of usage that defines if the uploaded file for indexing is related to disclosure and compliance hub.
