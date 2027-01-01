---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb95e16be69fd2460dbadba57ea43ee36934e7761db79ab4802fc7d826b2fcfc
title: VlocityOpenInterface2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_vlocityopeninterface2_657967.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_vlocityopeninterface2_657967.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b450df068d7a041f53e2322ec36a4dfcb9d9790a5116d61600b3a8adc8ed9dea
description: VlocityOpenInterface2 supports normal remote calls and remote calls that use the Continuation object. It differs slightly due to the return time of the invokeMethod on an object. In VlocityOpenInterface, the invokeMethod returns a Boolean. In VlocityOpenInterface2, the invokeMethod returns an object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# VlocityOpenInterface2

VlocityOpenInterface2 supports normal remote calls and remote calls that use the Continuation object. It differs slightly due to the return time of the invokeMethod on an object. In VlocityOpenInterface, the invokeMethod returns a Boolean. In VlocityOpenInterface2, the invokeMethod returns an object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Only classes that implement VlocityOpenInterface2 can be used in continuations. For more information, see [Apex Continuations: Asynchronous Callouts from Visualforce Pages](https://developer.salesforce.com/blogs/developer-relations/2015/02/apex-continuations-asynchronous-callouts-visualforce-pages).

**Type**

Loosely typed

**Triggered When**

See individual implementations.

**Called In**

See individual implementations.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319306e98">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319306e104">Implementation</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d319306e107">Signature</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d319306e98 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Implementation" class="slds-cell-wrap" style="vertical-align:top;" headers="d319306e104 ">
            <p style="margin-bottom:0;">
              OmniCPQServiceWrapperOmniCPQServiceWrapper
            </p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d319306e107 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">global Object invokeMethod(String methodName, Map&lt;String,Object&gt; inputMap, Map&lt;String,Object&gt; outMap, Map&lt;String,Object&gt; options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

None

**Other Implementations**

The OmniCPQServiceWrapperOmniCPQServiceWrapper implementation is a class for OmniScript that supports named methods used in guided selling.

**Parameters**

See OmniCPQServiceWrapperOmniCPQServiceWrapper.

**Sample Implementation**

```
global with sharing class OmniCPQServiceWrapper implements VlocityOpenInterface2 {
   global Object invokeMethod(String methodName,
      Map<String,Object> inputMap,
      Map<String,Object> outMap, Map<String,Object> options) {
      Boolean success = true;
      String errors = 'OK';
      try {
         if (methodName == 'createOrder') {
            createOrder(inputMap, outMap, options);
         } else if (methodName == 'getProducts') {
            getProducts(inputMap, outMap, options);
         } else if (methodName == 'addToCart') {
            if (options.get('vlcOperation').equals('Add'))
               addProducts(inputMap, outMap, options);
            else if (options.get('vlcOperation').equals('Remove'))
               removeItemFromCart(inputMap, outMap, options);
            else if (options.get('vlcOperation').equals('configureProd'))
               configureProduct(inputMap, outMap, options);
         } else if (methodName == 'updateCart') {
            if (options.get('vlcOperation').equals('Delete'))
               deleteItem(inputMap, outMap, options);
            else if (options.get('vlcOperation').equals('Update'))
               updateItem(inputMap, outMap, options);
            else if (options.get('vlcOperation').equals('configureProdInCart'))
               configureProductInCart(inputMap, outMap, options);
            else if (options.get('vlcOperation').equals('saveProductsPostConfig'))
               saveProductsPostConfig(inputMap, outMap, options);
            else
               getItems(inputMap, outMap, options);
         } else if (methodName == 'submitOrder') {
            submitOrder(inputMap, outMap, options);
         } else if (methodName == 'upgradeAsset') {
            upgradeAsset(inputMap, outMap, options);
         } else if (methodName == 'getAssets') {
            getAssets(inputMap, outMap, options);
         }
      } catch (Exception e) {
         Logger.err(e.getStackTraceString());
         errors = e.getMessage();
         success = false;
      }
      outMap.put('success', success);
      outMap.put('error', errors);
      return success;
   }
   public void getAssets(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void upgradeAsset(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> option) {
   }
   public void createOrder(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void getUpdatedCart(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void getProducts(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void addProducts(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void removeItemFromCart(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void deleteItem(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void updateItem(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void submitOrder(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
   public void getItems(Map<String,Object> inputMap, Map<String,Object> outputMap, Map<String,Object> options) {
   }
}
```