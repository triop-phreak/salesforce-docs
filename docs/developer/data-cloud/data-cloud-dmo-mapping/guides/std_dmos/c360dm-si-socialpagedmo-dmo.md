---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d387ea47ee574308cc7355e67e461e1c44f77dc39ef641fa0ea76c96f9cc6bab
title: Social Page DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-socialpagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-socialpagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44648339259365291e648051823b68d164bd1abbb255d8e43baf9160ef488745
products:
  - Data 360
---
# Social Page DMO

## Object Properties

**Object API Name:** `ssot__SocialPage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryName](#countryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImageUrl](#imageurl)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProductsList](#productslist)
- [SocialPageCategory](#socialpagecategory)
- [Url](#url)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryName

- **Field API Name:** `ssot__CountryName__c`
- **Data Type:** TEXT
- **Description:** The country for the page.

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
- **Description:** The Id of the page.

### ImageUrl

- **Field API Name:** `ssot__ImageUrl__c`
- **Data Type:** TEXT
- **Description:** A link to the preview picture of the page.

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
- **Description:** The name of the page.

### ProductsList

- **Field API Name:** `ssot__ProductsList__c`
- **Data Type:** TEXT
- **Description:** The products of the company. Applicable to companies. Example: Nike-Air-Max-DN, Nike-Air-Max-Muse, A-Ma-Manière-x-Nike-While-You-Were-Sleeping-Collection.

### SocialPageCategory

- **Field API Name:** `ssot__SocialPageCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the page. Example : Advertising Agency, Brand Agency, Copywriting Service, Digital/Online Marketing Agency.

### Url

- **Field API Name:** `ssot__Url__c`
- **Data Type:** TEXT
- **Description:** A link to the page.
