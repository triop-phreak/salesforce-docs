---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91cb78cec805b0ea9ffeac026edd97262f2c1c7535a3dfc14eedc4a6fb46f18a
title: CatalogsOpenInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_catalogsopeninterface_652904.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_catalogsopeninterface_652904.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f572c9ff9216d71c83eebe0a6c8347e561b3cf685a2975e37c9f5d2c824b5f
description: The CatalogsOpenInterface gets the children catalog IDs of a given parent catalog ID. You may want to modify the set of child catalogs that is returned, such as filtering out catalogs with zero products, or filtering based on other variables.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CatalogsOpenInterface

The CatalogsOpenInterface gets the children catalog IDs of a given parent catalog ID. You may want to modify the set of child catalogs that is returned, such as filtering out catalogs with zero products, or filtering based on other variables.

**Type**

Loosely typed

**Triggered When**

The getCatalogs API triggers the CatalogsOpenInterface when it gets the catalog hierarchy.

**Called In**

The CatalogService.cls calls the CatalogsOpenInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d291487e68">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d291487e74">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d291487e68 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d291487e74 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">global Boolean invokeMethod(String methodName, Map&lt;String,Object&gt; inputMap, Map&lt;String,Object&gt; outputMap, Map&lt;String,Object&gt; options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultCatalogsOpenImplementationDefaultCatalogsOpenImplementation

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, getChildCatalogIDs returns the children catalog IDs of a given parent catalog ID.

inputMap

Required

Type: Map<String, Object>

The input map contains catalog ID, of type ID, which is the parent catalog ID.

**Output Parameters**

None

**Sample Implementation**

```
global with sharing class DefaultCatalogsOpenImplementation implements VlocityOpenInterface{
   global Boolean invokeMethod(String methodName, Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
      Boolean success = true;
      try
      {
         if (outputMap == null)
         {
            outputMap = new Map<String, Object>();
         }
         if (methodName == 'getChildCatalogIds')
         {
            getChildCatalogIds(inputMap, outputMap);
         }
      }catch(Exception e){
         success = false;
         outputMap.put('error', e.getMessage());
         outputMap.put('childCatalogsList', new List<Id>());
      }
      return success;
   }
   /*
   * Default: get ALL the child Catalog Ids for a given parent Catalog Id
   * User may want to modify the set of child Catalogs that is returned, such as filtering out catalogs with zero products
   */
   private void getChildCatalogIds(Map<String,Object> inputMap, Map<String,Object> outputMap) {
   Id catalogId = (Id)inputMap.get('catalogId');
   List<CatalogRelationship__c> children = [select Id,Name,ChildCatalogId__r.Id,ChildCatalogId__r.Name from CatalogRelationship__c
      where ParentCatalogId__c = :catalogId order by SequenceNumber__c NULLS LAST,ChildCatalogId__r.Name];
   List<Id> retval = new List<Id>();
   for (CatalogRelationship__c c:children) {
      retval.add(c.ChildCatalogId__c);
   }
      outputMap.put('childCatalogsList', retval);
   }
}
```