---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc67a397b73e8f2c000e8a2596f2caeaf2a83d2109f46a178e56e55fc9d4822f
title: Image DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-imagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-imagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57431afcaffef14bc520dc1f6264566106459318e0aa2f8ca9f1f97083055a66
products:
  - Data 360
---
# Image DMO

Represents a media image asset, including its URL, view type, alternate text, and external source information.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Image_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [ImageAlternateText](#imagealternatetext)
- [ImageTitleText](#imagetitletext)
- [ImageUrl](#imageurl)
- [ImageViewType](#imageviewtype)
- [ImplementorType](#implementortype)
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

### ExternalRecordId

- **Field API Name:** `ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ImageAlternateText

- **Field API Name:** `ImageAlternateText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the image alternate text.

### ImageTitleText

- **Field API Name:** `ImageTitleText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the image title text.

### ImageUrl

- **Field API Name:** `ImageUrl__c`
- **Data Type:** TEXT
- **Description:** The URL for image url.

### ImageViewType

- **Field API Name:** `ImageViewType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the image view type.

### ImplementorType

- **Field API Name:** `ImplementorType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the implementor type.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
