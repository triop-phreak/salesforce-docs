---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03206b9b5a43dbe8d3110d3e5c463d9d5d1774af685830d906bc3b3361239e2a
title: PricingInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricinginterface_655931.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricinginterface_655931.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24e4c450cf6cf42cfc296a095f611801bfc578bafaaeeafde2c0db4fbe0a427b
description: The PricingInterface prices products for an opportunity, order, or quote. The pricing process ranges from simple to complex, depending on customer requirements.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PricingInterface

The PricingInterface prices products for an opportunity, order, or quote. The pricing process ranges from simple to complex, depending on customer requirements.

Vlocity provides an unmanaged package that uses a sample Pricing flow, the PricingRulesFlowImplementation. Use this as a sample for developing a Pricing flow that suits your business requirements.

**Type**

Strongly typed

**Triggered When**

The PricingInterface is triggered whenever a create, remove, update, or delete action is initiated on opportunity, order, or quote line items.

**Called In**

LineItem handlers call the implementation associated with the PricingInterface and invoke the implementation’s priceLineItems method.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313640e64">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d313640e69">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d313640e64 ">
            <p style="margin-bottom:0;">global</p>
          </td>
          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d313640e69 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">void priceLineItems(SObject parent, List&lt;SObject&gt; itemList)</code></pre>
          </td>
        </tr>
      </tbody>
    </table>

**Default Implementation**

The PricingRulesFlowImplementation prices the line items in the opportunity, order, or quote using price book pricing.

**Other Implementations**

- PricingRulesFlowImplementation calls the Pricing Rules flow to implement pricing using price book pricing.
- PricingPlanService supports both pricing plans and price list pricing. All of its pricing steps can be managed through the default pricing plan in Vlocity Product Console.
- PricingElementServiceImplementation supports only price list pricing. It does not support pricing plans.
- Available in CME 240.20 and later: any XLIs (OrderItem, QuoteLineItem, OpportunityLineItem records) that are modified in a custom pricing implementation aren't saved to the system. To save them, use the `FlowStaticMap` class in custom pricing implementations to set the `markDirty` keys of the XLIs. Note that you can only use this fix for modifications to in-memory objects. If the items are queried again, the logic overrides any existing objects that were present in the dirty map.
    
    `FlowStaticMap.flowMap.put('markDirty', itemsToMarkDirty);`
    
    Sample implementation
    
    ```
    global inherited sharing class CustomPricingImplementation implements GlobalInterfaces.PricingInterface, UOWSupportedInterface
    {
      global void priceLineItems(SObject parent, List<SObject> itemList) {
        String nsp = 'vlocity_cmt__';
        List<SObject> itemsToMarkDirty = new List<SObject>();
        for(SObject item: itemList) {   
          item.put(nsp + 'OneTimeCharge__c', 100);
          item.put(nsp + 'RecurringCharge__c', 400);
          itemsToMarkDirty.add(item);
        }
        vlocity_cmt.FlowStaticMap.flowMap.put('markDirty', itemsToMarkDirty);
      }
    }
    ```

**Input Parameters**

parent

Required

Type: <sObject>

The parent object—Opportunity, Order, or Quote—related to the pricing operation

itemList

Required

Type: List<Object>

List of line items to price

**Output Parameters**

None

**Sample Implementation**

```
global class DefaultPricingImplementation implements GlobalInterfaces.PricingInterface {
   global void priceLineItems(SObject parent, List < SObject > itemList) {
      String nsp = ApplicationUtilities.getNamespacePrefix();
      Set < String > priceBookEntryIDs = new Set < String > ();
      List < Id > itemIdList = new List < Id > ();
      for (SObject item: itemList) {
         priceBookEntryIDs.add(String.valueOf(item.get('PricebookEntryId')));
      }
      // Need current prices
      List < PricebookEntry > pbEntries = [SELECT Id, UnitPrice, FloorPrice__c,
         RecurringPrice__c
         FROM PricebookEntry
         WHERE Id IN: priceBookEntryIDs
      ];
      Map < String, PricebookEntry > entryMap = new Map < String, PricebookEntry > ();
      for (PricebookEntry pbe: pbEntries) {
         entryMap.put(pbe.Id, pbe);
      }
      for (SObject item: itemList) {
         Id itemId = (Id) item.get('Id');
         itemIdList.add(itemId);
         Id pbeId = (Id) item.get('PricebookEntryId');
         PricebookEntry pbi = entryMap.get(pbeId);
         Decimal uCharge = (Decimal) pbi.get('UnitPrice');
         Decimal recCharge = (Decimal) pbi.get(nsp + 'RecurringPrice__c');
         Decimal qty = (Decimal) item.get('Quantity');
         Decimal otManDiscount = (Decimal) item.get(nsp + 'OneTimeManualDiscount__c');
         Decimal recManDiscount = (Decimal) item.get(nsp + 'RecurringManualDiscount__c');
         // These shouldn't ever happen.
         qty = (qty != null) ? qty : 1;
         uCharge = (uCharge != null) ? uCharge : Decimal.valueOf(100000000); // Default price is expensive.
         recCharge = (recCharge != null) ? recCharge : 0.0;
         otManDiscount = (otManDiscount != null) ? otManDiscount : 0.0;
         recManDiscount = (recManDiscount != null) ? recManDiscount : 0.0;
         Decimal oneTimeComputePrice = uCharge - uCharge * otManDiscount / 100;
         Decimal oneTimeTotal = onetimeComputePrice * qty;
         Decimal recComputePrice = recCharge - recCharge * recManDiscount / 100;
         Decimal recTotal = recComputePrice * qty;
         /*
            Logic for Optys ONLY with result that rollup into Opty.Amount is the correct number.
            Rollup comes from LI.TotalAmount
            Do calculation so that UnitPrice = OneTime + (Recurring * NumberOfMonths)
            SF will do calculation so that TotalPrice is UnitPrice * Qty
            */
         if (parent.getSObjectType() == Opportunity.SObjectType) {
            String lineNum = (String) item.get(nsp + 'LineNumber__c');
            Decimal numMonths = ((Opportunity) parent).NumberOfContractedMonths__c;
            numMonths = (numMonths != null) ? numMonths : 0;
            Decimal calcUnitPrice = oneTimeComputePrice + (recComputePrice * numMonths);
            item.put('UnitPrice', calcUnitPrice);
            Decimal upAfter = (Decimal) item.get('UnitPrice');
            // if PBE changes while Order(etc) is 'Draft' then the List OT and Recurring
            // charges for that item should update
            item.put(nsp + 'OneTimeCharge__c', uCharge);
            item.put(nsp + 'RecurringCharge__c', recCharge);
            item.put(nsp + 'OneTimeCalculatedPrice__c', oneTimeComputePrice);
            item.put(nsp + 'RecurringCalculatedPrice__c', recComputePrice);
            item.put(nsp + 'RecurringTotal__c', recTotal);
            item.put(nsp + 'OneTimeTotal__c', oneTimeTotal);
            // Discount stuff.
            item.put(nsp + 'OneTimeManualDiscount__c', otManDiscount);
            item.put(nsp + 'RecurringManualDiscount__c', recManDiscount);
         }
         update itemList;
         EffectivePriceCalculation.invokeMethod(itemIdList);
      }
   }
```