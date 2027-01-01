---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18fea27b881327f3f95d8581ee5f890163215656b0ae76c1a13da2308af51d27
title: Cache for Top-Level Integration Procedure Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cache_for_top_level_integration_procedure_data_54841.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_top_level_integration_procedure_data_54841.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1146c6563a98c49da21e2b37ff424ff1275a78f3ddbe7d58801dd777e91d80c
description: Using a cache to store frequently accessed, infrequently updated Integration Procedure data saves round trips to the database and improves performance. You can cache all the data for an Integration Procedure, as described here, or you can use a Cache Block to cache only part of it.
products:
  - Omnistudio
release: "264"
---
# Cache for Top-Level Integration Procedure Data

Using a cache to store frequently accessed, infrequently updated Integration Procedure data saves round trips to the database and improves performance. You can cache all the data for an Integration Procedure, as described here, or you can use a Cache Block to cache only part of it.

To configure top-level caching for an Integration Procedure, go to the Procedure Configuration and set the **Salesforce Platform Cache Type** and **Time To Live In Minutes** properties. See [Configure Top-Level Caching for an Integration Procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_top_level_caching_for_an_integration_procedure_54929.htm&release=264.0.0&type=5 "To configure top-level caching for an Integration Procedure, go to the Procedure Configuration and set the Salesforce Platform Cache Type and Time To Live In Minutes properties.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

If an Integration Procedure that has top-level caching enabled fails, its data isn’t cached.

## Options in Preview for Top-Level Caching

When you test an Integration Procedure that uses top-level caching in the Preview tab, you can use two caching settings in the Options JSON section. These settings control top-level data and have no effect on the metadata cache.

- `ignoreCache` — Doesn't clear or save data to the cache. The default value is `true`. Use this setting to test Integration Procedure steps without the possible interference of caching effects.
- `resetCache` — Forces data to be saved to the cache. The default value is `false`. Use this setting as part of testing caching itself.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

To test caching, be sure to set `ignoreCache` to `false`. See [Create a Top-Level Caching Example](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_top_level_caching_example_54974.htm&release=264.0.0&type=5 "An Integration Procedure accepts a list of first or last names and retrieves Contacts having those names. Top-level caching to the VlocityAPIResponse partition improves Contact retrieval performance.").

You can pass ignoreCache and resetCache as parameters when you invoke an Integration Procedure that uses caching using a REST API. For example, you can include `?resetCache=true` in the URL to force caching. See [Integration Procedure Invocation from REST APIs](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_invocation_from_rest_apis_55792.htm&release=264.0.0&type=5 "With a REST API, you can use either a GET or a POST call to invoke an Integration Procedure and retrieve the result. The difference between the two is that a GET call can't pass data with a JSON request body.").

## Top-Level Caching JSON Nodes and REST Headers

If top-level caching is configured and the Integration Procedure is active, the Integration Procedure JSON can include the following nodes under the root node:

- `vlcCacheKey` — Key for any data stored in the cache
- `vlcCacheResult` — Included and set to true if data is retrieved from the cache
- `vlcCacheEnabled` — Included and set to false if the `ignoreCache` setting disables caching
- `vlcCacheException` — Any caching errors

These nodes are returned as headers if you invoke an Integration Procedure that uses top-level caching using a REST API. See [Integration Procedure Invocation from REST APIs](https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_invocation_from_rest_apis_55792.htm&release=264.0.0&type=5 "With a REST API, you can use either a GET or a POST call to invoke an Integration Procedure and retrieve the result. The difference between the two is that a GET call can't pass data with a JSON request body.").

## Methods for Clearing Top-Level Data

To clear top-level Integration Procedure data from the cache, execute these Connect APIs in the Developer Console.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Starting with Summer ‘25, replace the `clearSessionCache`, `clearOrgCache`, and `clearAllCache` methods with the Connect APIs to clear top-level Integration Procedure data from the cache.

- Clear session cache:
    
    Starting with Summer ‘25, replace the `IntegrationProcedureService.clearSessionCache('Type_Subtype', new Map<String, Object>{'key' => 'value'})` method with this API:
    
    ```
    ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
    ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
    apexInput.ipKey = ipKey;
    apexInput.inputData = JSON.serialize(inputData);
    List l = new List();
    l.add(apexInput);
    finalInput.ipInput = l;
    finalInput.cacheStorageType = ConnectApi.CacheStorageType.Session;
    ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);
    ```
    
    ipKey: Specifies the Integration Procedure to invoke in Type\_Subtype format.
    
    inputData: Specifies the input in the Map<string,object> format.
- Clear session cache with `vlcCacheKey`:
    
    Starting with Summer ‘25, replace the `IntegrationProcedureService.clearSessionCache('vlcCacheKey')` method with this API:
    
    ```
    ConnectApi.IntegrationProcedureCacheInputRepresentation apexInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
    List cacheKeyList = new List();
    cacheKeyList.add(vlcCacheKey);
    apexInput.cacheKeys= cacheKeyList;
    apexInput.cacheStorageType = ConnectApi.CacheStorageType.Session;
    ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(apexInput);
    ```
- Clear org cache:
    
    Starting with Summer ‘25, replace the `IntegrationProcedureService.clearOrgCache('Type_Subtype', new Map<String, Object>{'key' => 'value'})` method with this API:
    
    ```
    ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
    ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
    apexInput.ipKey = ipKey;
    apexInput.inputData = JSON.serialize(inputData);
    List<ConnectApi.IntegrationProcedureCacheInputData> l = new List<ConnectApi.IntegrationProcedureCacheInputData>();
    l.add(apexInput);
    finalInput.ipInput = l;
    finalInput.cacheStorageType = ConnectApi.CacheStorageType.Org;
    ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);
    ```
- Clear org cache with `vlcCacheKey`:
    
    Starting with Summer ‘25, replace the `IntegrationProcedureService.clearOrgCache('vlcCacheKey')` method with this API:
    
    ```
    ConnectApi.IntegrationProcedureCacheInputRepresentation apexInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
    List<String> cacheKeyList = new List<String>();
    cacheKeyList.add(vlcCacheKey);
    apexInput.cacheKeys= cacheKeyList;
    apexInput.cacheStorageType = ConnectApi.CacheStorageType.Org;
    ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(apexInput);
    ```
- Clear all cached data for an Integration Procedure, including session cache data, org cache data, and metadata:
    
    Starting with Summer ‘25, replace the `IntegrationProcedureService.clearAllCache('Type_Subtype')` method with this API:
    
    ```
    ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
    ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
    apexInput.ipKey = ipKey;
    List<ConnectApi.IntegrationProcedureCacheInputData> l = new List<ConnectApi.IntegrationProcedureCacheInputData>();
    l.add(apexInput);
    finalInput.ipInput = l;
    finalInput.cacheStorageType = ConnectApi.CacheStorageType.All;
    ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);
    ```