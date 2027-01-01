---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 228f22c2319c3c21bf5aa95ada6f273592defd562f060da975eaf33e82b6f81a
title: GetProductListInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getproductlistinterface_654384.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getproductlistinterface_654384.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2c70e448e71d6d1f2bc3789a0d649ada1b902b1dc418fcfa60f371da24283e8
description: Get the list of products to choose as conditions for contract template sections.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetProductListInterface

Get the list of products to choose as conditions for contract template sections.

**Type**

Loosely typed

**Triggered When**

The GetProductListInterface is triggered when the user associates product conditions to template document sections.

**Called In**

The Document Template page uses the DocumentTemplateDisplayController, which calls the GetProductListInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d380474e74">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d380474e80">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d380474e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d380474e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetProductListImplementationDefaultGetProductListImplementation gets the list of active products.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, getProductList

**Output Parameters**

productList

Required

The list of products, `outMap.put('productList', prodList);`

**Sample Implementation**

```
global with sharing class CustomGetProductListImplementation implements vlocity_cmt.VlocityOpenInterface
{
   public Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      if(methodName == 'getProductList')
      {
         getProductList(inputMap, outMap, options);
      }
      return success;
   }
   private void getProductList(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      List<Product2> prodList = [SELECT
         Id,
         Name
      FROM
         Product2
      WHERE
         IsActive = true
      ORDER BY
         Name
      LIMIT 50000];
      outMap.put('productList', prodList);
   }
}
```