---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7a7f4c01919012fa60c987f7fc3fe988425cbb331288d89c78aafc9bd06ac9a
title: Connect APIs for Cache Management in Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_connect_apis_for_cache_management_in_data_mappers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_connect_apis_for_cache_management_in_data_mappers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d60b53ed47ea81b94ce595e5afce00a57621b871d0290d5e452937bc63faab62
description: See this table for a summary of Connect APIs to call Data Mappers from Apex classes. Starting with Summer ’25, replace the existing methods in the DRGlobal Apex classes with the Connect APIs.
products:
  - Omnistudio
release: "264"
---
# Connect APIs for Cache Management in Data Mappers

See this table for a summary of Connect APIs to call Data Mappers from Apex classes. Starting with Summer ’25, replace the existing methods in the DRGlobal Apex classes with the Connect APIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6524e43">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6524e46">Connect API</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6524e49">Existing Method (Replace with Connect API)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d6524e43 ">Clear metadata cache for a Data Mapper</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d6524e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.DatamapperCacheInputParamRepresentation finalInput = new ConnectApi.DatamapperCacheInputParamRepresentation();
ConnectApi.DataMapperParamRepresentation param = new ConnectApi.DataMapperParamRepresentation();
param.dataMapperName = <var>DataMapperName</var>;
finalInput.dataMapperList = new List&lt;ConnectApi.DataMapperParamRepresentation&gt;();
finalInput.dataMapperList.add(param);
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
ConnectApi.DatamapperClearCacheOutputRepresentation response = ConnectApi.OmniDesignerConnect.clearDatamapperCache(finalInput);</code></pre>
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.DatamapperCacheInputParamRepresentation finalInput = new ConnectApi.DatamapperCacheInputParamRepresentation();
ConnectApi.DataMapperParamRepresentation param = new ConnectApi.DataMapperParamRepresentation();
param.dataMapperName = 'DM_Create_Contact';
finalInput.dataMapperList = new List&lt;ConnectApi.DataMapperParamRepresentation&gt;();
finalInput.dataMapperList.add(param);
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
ConnectApi.DatamapperClearCacheOutputRepresentation response = ConnectApi.OmniDesignerConnect.clearDatamapperCache(finalInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6524e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DRGlobal.clearCacheForDataRaptor('DataMapperName');</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d6524e43 ">Clear session cache for all Data Mappers</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d6524e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.DatamapperCacheInputParamRepresentation finalInput = new ConnectApi.DatamapperCacheInputParamRepresentation();
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
ConnectApi.DatamapperClearCacheOutputRepresentation response = ConnectApi.OmniDesignerConnect.clearDatamapperCache(finalInput);</code></pre>
              <p>Example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.DatamapperCacheInputParamRepresentation finalInput = new ConnectApi.DatamapperCacheInputParamRepresentation();
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
ConnectApi.DatamapperClearCacheOutputRepresentation response = ConnectApi.OmniDesignerConnect.clearDatamapperCache(finalInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d6524e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DRGlobal.clearCacheForAllDataRaptor();</code></pre>
            </td>

          </tr>
        </tbody>
      </table>