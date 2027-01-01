---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dd4406bc20a3393551694363dfb3b0b9c175d38a91faef52f4dc787e610bbb5
title: ProdCatalogInfoOpenInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_prodcataloginfoopeninterface_656074.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_prodcataloginfoopeninterface_656074.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 353a2c4cc2d55cb65f1747ee1aa95e3c764f7bcdec44f7a56464004207078389
description: Get the catalog information for a product, in JSON format.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ProdCatalogInfoOpenInterface

Get the catalog information for a product, in JSON format.

**Type**

Loosely typed

**Triggered When**

Any API that gets a list of products triggers the ProdCatalogInfoOpenInterface.

**Called In**

The following classes call the ProdCatalogInfoOpenInterface:

- DefaultProductHierarchyImplementation.cls
- HierarchicalProductListGenerator.cls
- ProductHierarchyService.cls

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134520e101">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134520e107">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d134520e101 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d134520e107 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">global Boolean invokeMethod(String methodName, Map&lt;String,Object&gt; inputMap, Map&lt;String,Object&gt; outputMap, Map&lt;String,Object&gt; options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultProdCatalogInfoOpenImplementationDefaultProdCatalogInfoOpenImplementation

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, getCatalogInfoForProduct returns the catalog information for a given product ID.

inputMap

Required

Type: Map<String, Object>

The input map contains a price book entry (pbe) of type Map<String,Object>.

**Output Parameters**

None

**Sample Implementation**

```
global with sharing class DefaultProdCatalogInfoOpenImplementation implements VlocityOpenInterface{
   global Boolean invokeMethod(String methodName, Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
      Boolean success = true;
      try
      {
         if (outputMap == null)
         {
            outputMap = new Map<String, Object>();
         }
         if (methodName == 'getCatalogInfoForProduct')
         {
            getCatalogInfoForProduct(inputMap, outputMap);
         }
      }catch(Exception e){
         success = false;
         outputMap.put('error', e.getMessage());
         outputMap.put('childCatalogsList', new List<Id>());
         }
         return success;
      }
   /*
   * Default: Get Catalog info that is stored in Product2.CategoryData__c field
   * User may want to modify this to get Catalog info from a different cache
   */
   private void getCatalogInfoForProduct(Map<String,Object> inputMap, Map<String,Object> outputMap) {
      Map<String,Object> pbe = (Map<String,Object>)inputMap.get('pbe');
      List<JSONCategory> catJSON = new List<JSONCategory>() ;
      Product2 prod = (Product2)pbe.get('Product2');
      String serializedCatJSON;
      if (prod != null)
      {
         serializedCatJSON = prod.CategoryData__c;
      }
      if (serializedCatJSON != null) {
         catJSON = (List<JSONCategory>) JSON.deserialize(serializedCatJSON, List<JSONCategory>.class);
      }
      outputMap.put('productCatInfo',catJSON);
   }
}
```