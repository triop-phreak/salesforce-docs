---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38fd0a7d3e5eb1991d80d96e92370c99d215785c15eefac7ac00fa512f0acad1
title: Connect APIs for Cache Management in Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_connect_apis_for_cache_management_in_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_connect_apis_for_cache_management_in_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57961f6b574fe9fd0d27c9b5ce02df7f0de847b4a0c492c4ee3c2c2eda71b23a
description: See this table for a summary of Connect APIs to call Integration Procedures from Apex classes. Starting Summer ’25, replace the existing methods in the IntegrationProcedureService Apex classes with the Connect APIs.
products:
  - Omnistudio
release: "264"
---
# Connect APIs for Cache Management in Integration Procedures

See this table for a summary of Connect APIs to call Integration Procedures from Apex classes. Starting Summer ’25, replace the existing methods in the IntegrationProcedureService Apex classes with the Connect APIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99540e43">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99540e46">Connect API</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99540e49">Existing Method (Replace with Connect API)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e43 ">Clear org cache for an Integration Procedure.</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = <var>ipKey</var>;
apexInput.inputData = JSON.serialize(<var>inputData</var>);
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Org;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
              <p><var>ipKey</var>: Specifies the Integration Procedure to invoke in Type_Subtype
                format.</p>
              <p><var>inputData</var>: Specifies the input in the Map&lt;string,object&gt; format.</p>
              <p>

                Example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = 'LastNames_Cached';
Map&lt;String, Object&gt; map = new Map&lt;String, Object&gt;{'ContactLastName' =&gt; 'Smith'};
apexInput.inputData = JSON.serialize(map);
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Org;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IntegrationProcedureService.clearOrgCache(ipKey, inputData);</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e43 ">Clear org cache with vlcCacheKeys</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation apexInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
List&lt;String&gt; cacheKeyList = new List&lt;String&gt;();
cacheKeyList.add(<var>cacheKey</var>);
apexInput.cacheKeys= cacheKeyList;
apexInput.cacheStorageType = ConnectApi.CacheStorageType.Org;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(apexInput);</code></pre>
              <p>Example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation apexInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
List&lt;String&gt; cacheKeyList = new List&lt;String&gt;();
cacheKeyList.add('2032076016a1745801061oc');
apexInput.cacheKeys= cacheKeyList;
apexInput.cacheStorageType = ConnectApi.CacheStorageType.Org;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(apexInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IntegrationProcedureService.clearOrgCache(cacheKey);</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e43 ">Clear session cache for an Integration Procedure</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = <var>ipKey</var>;
apexInput.inputData = JSON.serialize(<var>inputData</var>);
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Session;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
              <p>Example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = 'LastNames_Cached';
Map&lt;String, Object&gt; map = new Map&lt;String, Object&gt;{'ContactLastName' =&gt; 'Smith'};
apexInput.inputData = JSON.serialize(map);
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Session;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IntegrationProcedureService.clearSessionCache(ipKey, inputData);</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e43 ">Clear session cache with vlcCacheKeys</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation apexInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
List&lt;String&gt; cacheKeyList = new List&lt;String&gt;();
cacheKeyList.add(<var>cacheKey</var>);
apexInput.cacheKeys= cacheKeyList;
apexInput.cacheStorageType = ConnectApi.CacheStorageType.Session;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(apexInput);</code></pre>
              <p>Example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation apexInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
List&lt;String&gt; cacheKeyList = new List&lt;String&gt;();
cacheKeyList.add('2032076016a1745801061oc');
apexInput.cacheKeys= cacheKeyList;
apexInput.cacheStorageType = ConnectApi.CacheStorageType.Session;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(apexInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IntegrationProcedureService.clearSessionCache(cacheKey);</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e43 ">Clear all cached data for an Integration Procedure</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = <var>ipKey</var>;
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.All;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
              <p>Example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = 'LastNames_Cached';
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.All;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IntegrationProcedureService.clearAllCache(ipKey);</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e43 ">Clear metadata cache for an Integration Procedure</td>

            <td data-label="Connect API" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e46 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = <var>ipKey</var>;
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
              <p>Example:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ConnectApi.IntegrationProcedureCacheInputRepresentation finalInput = new ConnectApi.IntegrationProcedureCacheInputRepresentation();
ConnectApi.IntegrationProcedureCacheInputData apexInput = new ConnectApi.IntegrationProcedureCacheInputData();
apexInput.ipKey = 'LastNames_Cached';
List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt; l = new List&lt;ConnectApi.IntegrationProcedureCacheInputData&gt;();
l.add(apexInput);
finalInput.ipInput = l;
finalInput.cacheStorageType = ConnectApi.CacheStorageType.Metadata;
ConnectApi.IntegrationProcedureCacheOutputRepresentation test = ConnectApi.OmniDesignerConnect.ClearIntegrationProcedureCache(finalInput);</code></pre>
            </td>

            <td data-label="Existing Method (Replace with Connect API)" class="slds-cell-wrap" style="vertical-align:top;" headers="d99540e49 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IntegrationProcedureService.clearMetadataCache(ipKey);</code></pre>
            </td>

          </tr>
        </tbody>
      </table>