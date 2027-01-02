---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 958f82b7e760b1296611afc57017b4d4c031817b67a1387c59d93918651e19cf
title: Info Library External Document DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-infolibraryexternaldocumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-infolibraryexternaldocumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2b85a8be09b9c0aa7fcc7c1975131427d3818c19efe4e3d477954e267f39dda
products:
  - Data 360
---
# Info Library External Document DMO

Represents the external document that's used to collaborate on Information Library content.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `InfoLibraryExternalDocument_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DocumentName](#documentname)
- [DocumentUrl](#documenturl)
- [Id](#id)
- [InfoLibraryExternalDocumentName](#infolibraryexternaldocumentname)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)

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

### DocumentName

- **Field API Name:** `DocumentName__c`
- **Data Type:** TEXT
- **Description:** The name of the document in the external storage.

### DocumentUrl

- **Field API Name:** `DocumentUrl__c`
- **Data Type:** URL
- **Description:** The URL of the external document.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the information library external document record.

### InfoLibraryExternalDocumentName

- **Field API Name:** `InfoLibraryExternalDocumentName__c`
- **Data Type:** TEXT
- **Description:** The name of the information library external document record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
