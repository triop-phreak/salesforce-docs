---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 490de39f4f28e195846b447147ef49633e89d8e9a93a1c833d00d5ffe722e23f
title: MarginRangeLoader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_marginrangeloader_655012.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_marginrangeloader_655012.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff18c5c0b77fcc774302c98e356982fc38855ac8d3d34d7adf65ee4222cce1ea
description: "Load margin range data from a calculation procedure and return the data in an output map. You can pass the calculation procedure name through a pricing plan step parameter:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# MarginRangeLoader

Load margin range data from a calculation procedure and return the data in an output map. You can pass the calculation procedure name through a pricing plan step parameter:

`(Pricing Plan Step (loadMarginRange))`

If you are creating your own implementation, you can write your own way to load margin data. See the output data format.

**Type**

Loosely typed

**Triggered When**

This interface is triggered by the calculation of pricing in the loadMarginRange pricing plan step.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364438e53">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d364438e59">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d364438e53 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d364438e59 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">sObject Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultMarginRangeLoaderImplementationDefaultMarginRangeLoaderImplementation

**Other Implementations**

None

**Input Parameters**

parent

Required

Type: sObject

The Order, Opportunity, or Quote for which pricing is being calculated.

lineItemList

Required

Type: List<SObject>

The list of OrderItem, OpportunityLineItem, or QuoteLineItem objects for which pricing is being calculated.

**Output Parameters**

matrixOutput

Type: Map<Id, Map<String, Decimal>>

The Id identifies the line item. The Map<String, Decimal> map expects these keys:

- OneTimeMarginLowerBound
- OneTimeMarginUpperBound
- RecurringMarginLowerBound
- RecurringMarginUpperBound

**Sample Implementation**

```
global class SampleMarginRangeLoaderImplementation implements vlocity_cmt.VlocityOpenInterface {
   global Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String,
      Object> output, Map<String, Object> options) {
      if (methodName.equals('loadMarginRanges')) {
         loadMarginRanges(input, output, options);
         return true;
      }
      return false;
   }
 
   private void loadMarginRanges(Map<String, Object> input, Map<String, Object> output,
         Map<String, Object> options) {
      //write your own logic
   }
}
```