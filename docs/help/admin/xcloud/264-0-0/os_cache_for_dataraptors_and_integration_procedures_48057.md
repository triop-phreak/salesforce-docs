---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9b99b2454aa9bd00ee57ac7f850ac9f63b3ec15e9fcf0f6d4aed907b33a0e3d
title: Improving Data Mapper Performance with Caching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cache_for_dataraptors_and_integration_procedures_48057.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures_48057.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afc013c5283cf3824fba2f71eba263e3869d3977c0408bde1e8080f5c2c58acf
description: Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Scale Cache in Omnistudio with standard runtime. Each serves a distinct purpose and comes with specific configuration considerations.
products:
  - Omnistudio
release: "264"
---
# Improving Data Mapper Performance with Caching

Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Data Mappers. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in the Data Mapper designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Scale Cache in Omnistudio with standard runtime. Each serves a distinct purpose and comes with specific configuration considerations.

Omnistudio also offers Metadata Cache, which is for internal use only. It’s not configurable by users. It stores Omnistudio component metadata or definitions, and not the actual data. You can configure the data to remain in the cache (time to live) for a maximum of 48 to 72 hours.

Omnistudio caches two different types of content:

- Metadata: The definition that includes the structure and configuration of Integration Procedures and Data Mappers, such as steps, mappings, and formulas. This is stored in Metadata Cache and is used to improve load times.
- Data: The response of a Data Mapper or an Integration Procedure that is cached in the Session Cache or Org Cache. Every time, when the same request input is entered or provided, the cached data is returned.

Types of data cache in Data Mappers include:

- Org Cache: The cached data is shared among all users in the same org. The org cache is recommended only if the data is non-sensitive or not user-specific. For example, picklists, configurations, or object data without any access restrictions. You can configure the data to remain in the cache (time to live) for a maximum of 48 hours.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
    
    Important
    
    Use org cache only for non-sensitive data.
- Session Cache: It stores user-specific data and is limited to active user sessions. It is safer for personalized data and helps reduce redundant processing for data that varies by user profile or permissions. You can configure the data to remain in the cache (time to live) for a maximum of 8 hours.

You can use caching with Data Mappers in three ways:

- Data Mapper metadata is automatically cached. If you use the Scale Cache, this automatic caching occurs unless you turn off the Scale Cache. If you use the Platform Cache, you must allocate space in the VlocityMetadata cache partition to enable this automatic caching.
- You can configure data caching on the Options tab of Data Mapper Extracts, Turbo Extracts, and Transforms.
- If you call a Data Mapper from an Integration Procedure that uses caching, the Data Mapper data is cached along with the Integration Procedure data.

You can also perform a record-level security check for cached data. See [Security for Omnistudio Data Mappers and Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_security_for_dataraptors_and_integration_procedures_48147.htm&release=264.0.0&type=5 "You can control access to Data Mappers and Integration Procedures using settings that reference Sharing Settings and Sharing Sets or Profiles and Permission Sets.").

## Methods to Clear Metadata from Data Mapper Cache

You can clear metadata from the cache for a Data Mapper or all Data Mappers at once.

1. Go to the Developer Console.
2. Click the user menu and select **Developer Console** from the menu.
3. Select **Debug** | **Open Execute Anonymous Window**.
4. To clear metadata cache for a Data Mapper, in the Apex code window, execute this code:
    
    ```
    ConnectApi.DatamapperCacheInputParamRepresentation finalInput = new ConnectApi.DatamapperCacheInputParamRepresentation();
    ConnectApi.DataMapperParamRepresentation param = new ConnectApi.DataMapperParamRepresentation();
    param.dataMapperName = 'DataMapperName';
    finalInput.dataMapperList = new List<ConnectApi.DataMapperParamRepresentation>();
    finalInput.dataMapperList.add(param);
    finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
    ConnectApi.DatamapperClearCacheOutputRepresentation response = ConnectApi.OmniDesignerConnect.clearDatamapperCache(finalInput);
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note Starting with Summer ‘25, replace the `namespace.DRGlobal.clearCacheForDataRaptor('DataMapperName')` method with this Connect API.
5. To clear the metadata cache for all Data Mappers, in the Apex code window, execute this code:
    
    ```
    ConnectApi.DatamapperCacheInputParamRepresentation finalInput = new ConnectApi.DatamapperCacheInputParamRepresentation();
    finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
    ConnectApi.DatamapperClearCacheOutputRepresentation response = ConnectApi.OmniDesignerConnect.clearDatamapperCache(finalInput);
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note Starting with Summer ‘25, replace the `namespace.DRGlobal.clearCacheForAllDataRaptor()` method with the Connect API to clear cache for all Data Mappers.

- **[Configure Caching for a Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_caching_for_data_mappers.htm&release=264.0.0&type=5)**  
    To configure top-level caching for a Data Mapper, go to the Procedure Configuration and set the **Salesforce Platform Cache Type** and **Time To Live In Minutes** properties.
- **[Connect APIs for Cache Management in Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_connect_apis_for_cache_management_in_data_mappers.htm&release=264.0.0&type=5)**  
    See this table for a summary of Connect APIs to call Data Mappers from Apex classes. Starting with Summer ’25, replace the existing methods in the DRGlobal Apex classes with the Connect APIs.