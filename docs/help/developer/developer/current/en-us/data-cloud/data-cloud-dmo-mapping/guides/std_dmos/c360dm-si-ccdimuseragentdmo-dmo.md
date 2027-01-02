---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abe57d08ebcf113d4478203a9dd0ca805a31142f71787b60ea38e9de5eb0ac6f
title: Cc Dim User Agent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimuseragentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimuseragentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67e35ed3887c424664e70e20d045a9ecf9459dd3f62bda5b0ab9256dc96101ae
products:
  - Data 360
---
# Cc Dim User Agent DMO

This DMO stores details about user agents, which describe the client software making a request.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimUserAgent_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CrawlerCategory](#crawlercategory)
- [CrawlerCategoryCode](#crawlercategorycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceBrand](#devicebrand)
- [DeviceBrandCode](#devicebrandcode)
- [DeviceClass](#deviceclass)
- [DeviceClassCode](#deviceclasscode)
- [DeviceMarketName](#devicemarketname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [NaturalUserAgentId](#naturaluseragentid)
- [Os](#os)
- [OsCode](#oscode)
- [OsFamily](#osfamily)
- [OsFamilyCode](#osfamilycode)
- [OsFamilyVendor](#osfamilyvendor)
- [OsFamilyVendorCode](#osfamilyvendorcode)
- [UaClass](#uaclass)
- [UaClassCode](#uaclasscode)
- [UaEngine](#uaengine)
- [UaFamily](#uafamily)
- [UaFamilyCode](#uafamilycode)
- [UaFamilyVendor](#uafamilyvendor)
- [UaFamilyVendorCode](#uafamilyvendorcode)
- [UaVersion](#uaversion)
- [UaVersionMajor](#uaversionmajor)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CrawlerCategory

- **Field API Name:** `CrawlerCategory__c`
- **Data Type:** TEXT
- **Description:** Category of the crawler (if applicable).

### CrawlerCategoryCode

- **Field API Name:** `CrawlerCategoryCode__c`
- **Data Type:** TEXT
- **Description:** Code for the crawler category.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceBrand

- **Field API Name:** `DeviceBrand__c`
- **Data Type:** TEXT
- **Description:** Brand of the device (for example, "Apple", "Samsung").

### DeviceBrandCode

- **Field API Name:** `DeviceBrandCode__c`
- **Data Type:** TEXT
- **Description:** Code for the device brand.

### DeviceClass

- **Field API Name:** `DeviceClass__c`
- **Data Type:** TEXT
- **Description:** Classification of the device (for example, "Desktop", "Mobile", "Tablet").

### DeviceClassCode

- **Field API Name:** `DeviceClassCode__c`
- **Data Type:** TEXT
- **Description:** Code for the device classification.

### DeviceMarketName

- **Field API Name:** `DeviceMarketName__c`
- **Data Type:** TEXT
- **Description:** Market name of the device (for example, "iPhone", "Galaxy S").

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a user agent.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### NaturalUserAgentId

- **Field API Name:** `NaturalUserAgentId__c`
- **Data Type:** TEXT
- **Description:** Normalized user agent identifier.

### Os

- **Field API Name:** `Os__c`
- **Data Type:** TEXT
- **Description:** Specific operating system (for example, "Windows 10", "iOS").

### OsCode

- **Field API Name:** `OsCode__c`
- **Data Type:** TEXT
- **Description:** Code for the operating system.

### OsFamily

- **Field API Name:** `OsFamily__c`
- **Data Type:** TEXT
- **Description:** Operating system family (for example, "Windows", "macOS").

### OsFamilyCode

- **Field API Name:** `OsFamilyCode__c`
- **Data Type:** TEXT
- **Description:** Code for the operating system family.

### OsFamilyVendor

- **Field API Name:** `OsFamilyVendor__c`
- **Data Type:** TEXT
- **Description:** Vendor of the operating system family.

### OsFamilyVendorCode

- **Field API Name:** `OsFamilyVendorCode__c`
- **Data Type:** TEXT
- **Description:** Code for the operating system family vendor.

### UaClass

- **Field API Name:** `UaClass__c`
- **Data Type:** TEXT
- **Description:** Classification of the user agent (for example, "Browser", "Crawler").

### UaClassCode

- **Field API Name:** `UaClassCode__c`
- **Data Type:** TEXT
- **Description:** Code for the user agent classification.

### UaEngine

- **Field API Name:** `UaEngine__c`
- **Data Type:** TEXT
- **Description:** Rendering engine of the user agent (for example, "WebKit", "Gecko").

### UaFamily

- **Field API Name:** `UaFamily__c`
- **Data Type:** TEXT
- **Description:** Family name of the user agent (for example, "Chrome", "Firefox").

### UaFamilyCode

- **Field API Name:** `UaFamilyCode__c`
- **Data Type:** TEXT
- **Description:** Code for the user agent family.

### UaFamilyVendor

- **Field API Name:** `UaFamilyVendor__c`
- **Data Type:** TEXT
- **Description:** Vendor of the user agent family.

### UaFamilyVendorCode

- **Field API Name:** `UaFamilyVendorCode__c`
- **Data Type:** TEXT
- **Description:** Code for the user agent family vendor.

### UaVersion

- **Field API Name:** `UaVersion__c`
- **Data Type:** TEXT
- **Description:** Full version string of the user agent.

### UaVersionMajor

- **Field API Name:** `UaVersionMajor__c`
- **Data Type:** TEXT
- **Description:** Major version number of the user agent.
