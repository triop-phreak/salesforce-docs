---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ac2832b0a376378c6af83845a91fec0111bc4a677c460a21cf4531e88ec53db
title: SplitProductInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_splitproductinterface_657236.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_splitproductinterface_657236.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 615a03de55e668b23ff19546833ec37309a93603252ff5475ab3521365ae131b
description: SplitProductInterface enables customers to split one line item into multiple lines. When a line item—either a single line item or a bundle—has a quantity greater than one, you can clone the line item into multiple individual lines to customize them.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# SplitProductInterface

SplitProductInterface enables customers to split one line item into multiple lines. When a line item—either a single line item or a bundle—has a quantity greater than one, you can clone the line item into multiple individual lines to customize them.

**Type**

Loosely typed

**Triggered When**

Taking the split action in the cart triggers the SplitProductInterface.

**Called In**

The following is the SplitProductInterface data flow:

1. LineItemManagementController and Ω
2. ProductLineItemActionParam
    
    Split action
3. ProductLineItemEventHandler
4. SplitProductInterface
5. invokeMethod
6. Success or failure
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Pricing is not called.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d327450e141">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d327450e147">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d327450e141 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d327450e147 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map input, Map output, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The [DefaultSplitProductImplementation](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultsplitproductimplementation_660357.htm&type=5&language=en_US) splits or copies a line item and its children with a quantity greater than one when the user must separately configure each line item. It gets the line number and the quantity of the line to be split. It gets the children of the line item if any. It sets the quantity of the original line number to one. It gets the next line numbers to use for copies. It clones the line and its children in a loop, adding the correct line numbers. At the end, it inserts all new lines.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note At the moment, this split feature can only perform a basic split. It doesn't support pricing, validation, promotions, or discounts.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, SplitProduct

inputMap

Required

Type: Map<String, Object>

The inputMap includes the following:

- parentId
    
    Type: Id
    
    The opportunity, order, or quote ID
- lineitemId
    
    Type: Id
    
    The opportunity, order, or quote line item ID

**Output Parameters**

outputMap

Type: Map<String, Object>

Not currently used

optionsMap

Type: Map<String, Object>

Not currently used

**Sample Implementation**

```
OrderItem oi =[select id,orderId from OrderItem where id='8021x00000132lX']; 
// replace with any valid OrderItem Id, can also be used for OpportunityItems or QuoteLineItems
vlocity_cmt.ProductLineItemActionParam productLineItemActionParam = new vlocity_cmt.ProductLineItemActionParam();
productLineItemActionParam.action = 'Split';
productLineItemActionParam.parentId = oi.OrderId;
productLineItemActionParam.lineItemId = oi.id;
Map<String,Object> itemInfoMap = new Map<String,Object>();
/**
  This sample array shows an example of the number of quantities to split by. 
  For an item with Quantity 6, this splitNumbers array will split the line item into 3 line items with 
  quantities 3, 2, and 1. An empty itemInfoMap means split equally with quantity 1.
  List<Integer> splitArray = new List<Integer>();
  splitArray.add(3);
  splitArray.add(2);
  splitArray.add(1);
  itemInfoMap.put('splitNumbers', splitArray);
 **/
productLineItemActionParam.itemInfoMap = itemInfoMap;
Map<String,Object> inputMap = new Map<String,Object>();
inputMap.put('SplitProduct', productLineItemActionParam);
system.debug('inputMap: '+inputMap);
Map<String,Object> outputMap = new Map<String,Object>();
Map<String,Object> optionsMap = new Map<String,Object>();
vlocity_cmt.DefaultSplitProductImplementation split = new vlocity_cmt.DefaultSplitProductImplementation();
split.invokeMethod('SplitProduct',inputMap,outputMap,optionsMap);
System.debug('outputMap: ' + outputMap);
```