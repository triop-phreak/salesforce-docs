---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5614bc49b3fb74e55b604b47ab5cf3e9313961134c44cb047de608a76bdbf341
title: Cache for Omnistudio Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cache_for_dataraptors_and_integration_procedures_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55ddfee79f5c118749bbcda75b0a15287cd8c047d62e49f54cccd3034b9f4c05
description: For the managed package runtime, Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Integration Procedures. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in Integration Procedure designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Vlocity Cache in Omnistudio with managed package runtime. Each serves a distinct purpose and comes with specific configuration considerations.
products:
  - Omnistudio
release: "264"
---
# Cache for Omnistudio Integration Procedures (Managed Package)

For the managed package runtime, Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Integration Procedures. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in Integration Procedure designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Vlocity Cache in Omnistudio with managed package runtime. Each serves a distinct purpose and comes with specific configuration considerations.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Caching of Integration Procedure metadata and Integration Procedure data is available in Summer '19 and later releases.

Omnistudio also offers Metadata Cache, which is for internal use only. It’s not configurable by users. It stores Omnistudio component metadata or definitions, and not the actual data. You can configure the data to remain in the cache (time to live) for a maximum of 48 to 72 hours.

Omnistudio caches two different types of content:

- Metadata: The definition that includes the structure and configuration of Integration Procedures and Data Mappers, such as steps, mappings, and formulas. This is stored in Metadata Cache and is used to improve load times.
- Data: The response of a Data Mapper or an Integration Procedure that is cached in the Session Cache or Org Cache. Every time, when the same request input is entered or provided, the cached data is returned.

Types of data cache in Integration Procedures include:

- Org Cache: The cached data is shared among all users in the same org. The org cache is recommended only if the data is non-sensitive or not user-specific. For example, picklists, configurations, or object data without any access restrictions. You can configure the data to remain in the cache (time to live) for a maximum of 48 hours.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Use org cache only for non-sensitive data.
- Session Cache: It stores user-specific data and is limited to active user sessions. It is safer for personalized data and helps reduce redundant processing for data that varies by user profile or permissions. You can configure the data to remain in the cache (time to live) for a maximum of 8 hours.

You can use caching with Integration Procedures in three ways:

- You can cache metadata for the entire Integration Procedure.
- You can cache the response of the entire Integration Procedure, called top-level data.
- You can cache the result of a specific set of steps by placing the steps inside a Cache Block.
    
    Use Cache Blocks if some parts of the Integration Procedure update data, or if you need different cached data to expire at different times. For example, current weather data changes more frequently than user session data.

You can also perform a record-level security check for cached data.

## Metadata Cache for Integration Procedures

Before you can cache Integration Procedure metadata in the Platform Cache, you must allocate space in the VlocityMetadata cache partition. See Allocate Space in the Platform Cache Partitions. Integration Procedure metadata is cached by default and Data Mapper metadata is automatically cached.

To disable metadata caching for an Integration Procedure, go to the Procedure Configuration and check the **Disable Definition Cache** checkbox.

![Under Cache Configuration, Disable Definition Cache is checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/disabledefinitioncache.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip

To test the performance benefit of metadata caching, execute the Integration Procedure in the Preview tab with **Disable Definition Cache** checked and then unchecked. Compare the Browser, Server, and Apex CPU values.

Behind this checkbox is the DisableDefinitionCache\_\_c boolean field, which defaults to false.

## Methods to Clear Metadata from Integration Procedure Cache

You can clear Integration Procedure metadata from the cache. [this topic](https://help.salesforce.com/s/articleView?id=xcloud.os_fix_the_datapack_import_export_error_no_configuration_found.htm&release=264.0.0&type=5 "For the managed package runtime, if you see the error message No Configuration Found while trying to import or export a DataPack, the issue is most likely with the configuration of the Salesforce org. This error often occurs in developer sandboxes that are missing some of the configuration files owing to a recent refresh or an install or upgrade that has missed a post-install or post-upgrade step. You can fix this error with code in Anonymous Apex."), but execute this line of code instead, specifying the Integration Procedure's Type and Subtype:

`namespace.IntegrationProcedureService.clearMetadataCache('Type_Subtype');`

You can clear all cached data for an Integration Procedure, including session cache data, org cache data, and metadata. Follow the instructions in [this topic](https://help.salesforce.com/s/articleView?id=xcloud.os_fix_the_datapack_import_export_error_no_configuration_found.htm&release=264.0.0&type=5 "For the managed package runtime, if you see the error message No Configuration Found while trying to import or export a DataPack, the issue is most likely with the configuration of the Salesforce org. This error often occurs in developer sandboxes that are missing some of the configuration files owing to a recent refresh or an install or upgrade that has missed a post-install or post-upgrade step. You can fix this error with code in Anonymous Apex."), but execute this line of code instead, specifying the Integration Procedure's Type and Subtype:

`namespace.IntegrationProcedureService.clearAllCache('Type_Subtype');`

## Methods to Clear Data from the Scale Cache

Integration Procedures use the Scale Cache and not the Platform Cache. To clear the Scale Cache, you can use either the preceding methods or the following ScaleCacheService method.

If you must clear Integration Procedure data from the Scale Cache, follow the instructions in [this topic](https://help.salesforce.com/s/articleView?id=xcloud.os_fix_the_datapack_import_export_error_no_configuration_found.htm&release=264.0.0&type=5 "For the managed package runtime, if you see the error message No Configuration Found while trying to import or export a DataPack, the issue is most likely with the configuration of the Salesforce org. This error often occurs in developer sandboxes that are missing some of the configuration files owing to a recent refresh or an install or upgrade that has missed a post-install or post-upgrade step. You can fix this error with code in Anonymous Apex."), but execute a line of code in this form instead:

`namespace.ScaleCacheService.invalidateCacheValue(new Map<String, String>{'VIPId' => Type_SubType});`																						

For example, to clear data from an Integration Procedure with a Type\_SubType of `LoopList_ContactNames`, use this line of code:

```
omnistudio.ScaleCacheService.invalidateCacheValue(new Map<String, String>{'VIPId' => 'LoopList_ContactNames'});																							
```

- **[Cache for Top-Level Integration Procedure Data (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_top_level_integration_procedure_data.htm&release=264.0.0&type=5)**  
    For the managed package runtime, using a cache to store frequently accessed, infrequently updated Integration Procedure data saves round trips to the database and improves performance. You can cache all the data for an Integration Procedure, as described here, or you can use a Cache Block to cache only part of it.
- **[Configure Top-Level Caching for an Integration Procedure (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_top_level_caching_for_an_integration_procedure.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to configure top-level caching for an Integration Procedure, go to the Procedure Configuration and set the **Salesforce Platform Cache Type** and **Time To Live In Minutes** properties.
- **[Create a Top-Level Caching Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_top_level_caching_example.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Integration Procedure accepts a list of first or last names and retrieves Contacts having those names. Top-level caching to the VlocityAPIResponse partition improves Contact retrieval performance.