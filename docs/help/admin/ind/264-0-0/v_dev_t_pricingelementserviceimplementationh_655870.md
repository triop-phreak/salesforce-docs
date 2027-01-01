---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c70a33514742ff31a84ccfeb2ac34feed816643db2d87d2e906d904d939d5f7
title: PricingElementServiceImplementationH
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricingelementserviceimplementationh_655870.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingelementserviceimplementationh_655870.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f4df782fad5a47f35ff7a26c3b35e2e646aa3af719370b4064112e68a222818
description: PricingElementServiceImplementationH is an event hook interface that enables pre- and post-invoke interception of PricingElementServiceImplementation methods.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PricingElementServiceImplementationH

PricingElementServiceImplementationH is an event hook interface that enables pre- and post-invoke interception of PricingElementServiceImplementation methods.

After the PricingElementServiceImplementationH is defined in the Interface Implementations, an open implementation can be associated with it. An example of this is the SamplePricingElementServiceHookImpl class included in the telco unmanaged package.

PricingElementServiceImplementationH can intercept the priceLineItems method in the PricingElementServiceImplementation. Therefore, the hook implementation method names include the suffixes `.PreInvoke` and `.PostInvoke`, such as priceLineItems.PreInvoke and priceLineItems.PostInvoke as seen in the sample implementation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

There is a limitation of 36 characters for hook interface names which is why the hook name for PricingElementServiceImplementation ends with just the "H," instead of "HookInterface."

## Type

Loosely typed

## Triggered When

The PricingElementServiceImplementationH interface is triggered before and after the PricingElementServiceImplementation invoke method is called.

## Called In

The PricingElementServiceImplementation invoke method calls the PricingElementServiceImplementationH interface.

## Signature

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274791e122">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d274791e127">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d274791e122 ">
              <p style="margin-bottom:0;">public</p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d274791e127 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">invokeMethod(Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options)</code></pre>
            </td>
          </tr>
        </tbody>
      </table>

## Default Implementation

There are no default implementations for hook interfaces. You must create hook interface implementations. A sample implementation for PricingElementServiceImplementationH is included below.

## Other Implementations

None

**Sample Implementation**

```
/**
* This class is used as a sample hook implementation to the PricingElementServiceImplementation.
* To use this class, create a PricingElementServiceImplementationH interface under All Tabs > Interface Implementations
* and set SamplePricingElementServiceHookImpl as the default and active implementation class. The invokeMethod of this
* hook class will be called both before and after the invokeMethod of the PricingElementServiceImplementation.
* The methods will be suffixed with PreInvoke and PostInvoke respectively to indicate whether it is being called before
* or after the PricingElementServiceImplementation method.
*/
global with sharing class SamplePricingElementServiceHookImpl implements vlocity_cmt.VlocityOpenInterface{
   global Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)  {
   try
   {
      System.debug('--- SamplePricingElementServiceHookImpl methodName: ' + methodName);
      if (methodName.equalsIgnoreCase('priceLineItems.PreInvoke'))
      {
         priceLineItemsPreInvoke(input, output,options);
      }
      else if (methodName.equalsIgnoreCase('priceLineItems.PostInvoke'))
      {
         priceLineItemsPostInvoke(input, output,options);
      }
   return true;
   }
      catch (Exception ex)
      {
         System.debug('--- Exception: ' + ex.getMessage());
         System.debug('--- Stack Trace: ' + ex.getStackTraceString());
         throw ex;
      }
   }
   private void priceLineItemsPreInvoke(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
      // do pre invoke logic here
   }
   private void priceLineItemsPostInvoke(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
      // do post invoke logic here
   }
}
```