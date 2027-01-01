---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f1f8b06e5f6f9aaced9bf6943569daa343ddd66f82d69dc32f7ee2ba5b8d144
title: PricingElementServiceImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricingelementserviceimplementation_662248.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingelementserviceimplementation_662248.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fb72f8ed7dcbe57f9085c3c800b48ad9bf7aa096101c984bf347423a81941a6
description: Uses pricing element pricing capabilities to retrieve the charges and adjustments for products in an opportunity, order, or quote from price lists administered in the Vlocity Product Console. PricingElementServiceImplementation also calculates price adjustments based on promotions also defined in Vlocity Product Console.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PricingElementServiceImplementation

Uses pricing element pricing capabilities to retrieve the charges and adjustments for products in an opportunity, order, or quote from price lists administered in the Vlocity Product Console. PricingElementServiceImplementation also calculates price adjustments based on promotions also defined in Vlocity Product Console.

Pricing elements are pricing objects with metadata information and prices. The following objects are involved in this implementation:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210650e37">
            <p style="margin-bottom:0;">Object</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210650e43">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e37 ">
            <p style="margin-bottom:0;">Pricing Variable</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e43 ">
            <p style="margin-bottom:0;">A pricing variable defines whether a price is a charge or an
              adjustment. A charge can be one-time or recurring with some
              frequency—monthly, yearly, and so on. An adjustment adjusts a charge by
              discounting it or marking it up by a percentage or by an absolute value. A
              pricing variable can have subtypes to distinguish prices further. A price
              can be standard, fee, penalty, or customer defined. Vlocity Cart uses the
              pricing variable to hold runtime calculated prices. The pricing variable
              binding object can bind to a field in the header line item) through the
              pricing variable binding object.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e37 ">
            <p style="margin-bottom:0;">Pricing Element</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e43 ">
            <p style="margin-bottom:0;">A pricing element has a one-to-one association with a pricing variable
              and defines an actual price or a reference to a pricing matrix used to
              calculate the price during runtime. Pricing elements are reusable and can be
              attached to more than one product in the price list.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e37 ">
            <p style="margin-bottom:0;">Price List</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e43 ">
            <p style="margin-bottom:0;">A price list is a container of pricing elements and the associations
              of pricing elements to products, which are called price list entries. A
              price list is like the Salesforce price book, except the price book
              associates each price book entry to only one product. A price list can have
              child price lists.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e37 ">
            <p style="margin-bottom:0;">Price List Entry</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e43 ">
            <p style="margin-bottom:0;">A price list entry associates a product with a reusable pricing
              element. It is like a Salesforce price book entry, except you can associate
              multiple price types with one product and adjust the price in the context of
              a parent offer or promotion.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e37 ">
            <p style="margin-bottom:0;">Context Rules</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210650e43 ">
            <p style="margin-bottom:0;">Use context rules to filter available price lists and their children
              based on user context information. Context rules can further filter
              associated price list entries to price products for a customer.</p>
          </td>

        </tr>
      </tbody>
    </table>

**Interface**

- PricingInterfacePricingInterface
- VlocityOpenInterface

**Sample Code**

```
public with sharing class PricingElementServiceImplementation implements GlobalInterfaces.PricingInterface, VlocityOpenInterface {
   private static String nameSpacePrefix = DBHelper.nsp;
   private static Boolean isLogging = false;
   private static String STR_CHARGES = 'CHARGES';
   private static String STR_ADJUSTMENTS = 'ADJUSTMENTS';
   private static String STR_OVERRIDES = 'OVERRIDES';
   private List<SObject> priceAdjList;
   private Map<String, Map<Id, PricingElementBase>> pleIdToWrapperMap;
   Map<String, List<SObject>> hierarchyMap;
   Map<String, SObject> lineNumToItemMap;
   Map<String, String> rootLineNumMap;
   Set<String> rootLineNumbers;
   Map<Id, PricingServiceResult> pricingResultMap;
   List<Id> itemIds;
   Map<Id, List<SObject>> priceAdjMap;
   SObject parentObj;
   static
   {
      String setting = getCpqConfigurationSetupValue('PricingElementServiceLogging');
      if (setting == 'True')
   {
      isLogging = true;
      }
   }
   public Boolean invokeMethod(String methodName,
      Map<String, Object> input,
      Map<String, Object> output,
      Map<String, Object> options)
   {
   try
      {
         if (isLogging)
            {
               doLog('methodName', methodName, false);
               doLog('input', input, true);
               doLog('options', options, true);
            }
         if (methodName == 'priceLineItems')
            {
               SObject parent = (SObject)input.get('parent');
               List<SObject> itemList = (List<SObject>)input.get('itemList');
               priceLineItems(parent, itemList);
               return true;
            }
            else if (methodName == 'executeCustomAction')
               {
                  String action = (String)input.get('customActionInput');
                  if (action == 'priceLineItems')
                  {
                     SObject parent = (SObject)FlowStaticMap.flowMap.get('parent');
                     List<SObject> itemList = (List<SObject>)FlowStaticMap.flowMap.get('itemList');
                     priceLineItems(parent, itemList);
                     return true;
                  }
               }
               else if (methodName == 'priceAssets')
               {
                  priceAssets(input, output, options);
                  return true;
               }
               output.put('Error', 'Unsupported method name: ' + methodName);
               return false;
            }
            catch (Exception ex)
            {
               System.debug(LoggingLevel.ERROR, ex);
               System.debug(LoggingLevel.ERROR, ex.getStackTraceString());
               throw new PricingElementServiceException(ex.getMessage());
            }
         }
      public void priceLineItems(SObject parent, List<SObject> itemList)
      {
         if (isLogging)
         {
            doLog('*** parent:', parent, true);
            doLog('*** itemList:', itemList, true);
         }
      if (parent == null || itemList == null || itemList.isEmpty())
      {
      // nothing to price
         doLog('Parent or itemList is null or empty.', null, false);
         return;
      }
         initialize();
         Map<Id, SObject> updateList = new Map<Id, SObject>();
         String itemObjectName = itemList[0].getSObjectType().getDescribe().getName();
         // TODO: fill context map
         Map<String, Object> contextMap = new Map<String, Object>();
         getPricingElementPrices(parent, itemObjectName, itemList, contextMap, updateList);
         if (!priceAdjList.isEmpty())
         {
            if (priceAdjList[0].getSObjectType() == OrderPriceAdjustment__c.sObjectType)
            {
            List<OrderPriceAdjustment__c> adjList = new List<OrderPriceAdjustment__c>();
            for (SObject so : priceAdjList)
            {
               adjList.add((OrderPriceAdjustment__c)so);
            }
            upsert adjList;
         }
         else if (priceAdjList[0].getSObjectType() == QuotePricingAdjustment__c.sObjectType)
         {
            List<QuotePricingAdjustment__c> adjList = new List<QuotePricingAdjustment__c>();
            for (SObject so : priceAdjList)
               {
                  adjList.add((QuotePricingAdjustment__c)so);
               }
               upsert adjList;
            }
         }
         if (!updateList.isEmpty())
         {
            if (isLogging)
            {
               doLog('updateList', updateList, true);
            }
            update updateList.values();
         }
         // apply parent level charges
         applyParentCharges(parent);
         calculateTimePolicy(parent);
         // clean up
         updateList.clear();
         updateList = null;
         cleanUp();
      }
      private void applyParentCharges(SObject parent)
      {
         if (priceAdjMap != null)
         {
            Boolean isDirty = false;
            List<SObject> priceAdjList = priceAdjMap.get(parent.Id);
            if (isLogging)
            {
               doLog('applyParentCharges priceAdjList', priceAdjList, true);
         }
         if (priceAdjList != null)
            {
               for (SObject priceAdj : priceAdjList)
         {
            Id priceVarId = (Id)priceAdj.get(nameSpacePrefix + 'PricingVariableId__c');
            if (priceVarId != null)
            {
               if (PricingVariableBindingService.isType(priceVarId, 'One-time', 'Price', 'Fee'))
               {
                  String objectName = parent.getSObjectType().getDescribe().getName();
                  Decimal amount = (Decimal)priceAdj.get(nameSpacePrefix + 'Amount__c');
                  if (amount != null)
                  {
                     List<PricingVariableBinding__c> bindings = PricingVariableBindingService.getBindingsByPriceVariableId(priceVarId);
                     if (bindings != null) {
                     for (PricingVariableBinding__c binding : bindings) {
                     if (objectName == binding.DestinationSObjectType__c) {
                     parent.put(binding.DestinationFieldApiName__c, amount);
                     isDirty = true;
                  }
               }
            }
         }
      }
   }
}
         }
         if (isDirty)
         {
            update parent;
         }
      }
   }
private void calculateTimePolicy(SObject parent)
{
   //Run Time Plan/Time Policy calculation implementation
   String timePolicyInter = CustomSettingsUtilities.getCustomClassImplemenationName('TimePolicy');
   Type t = Type.forName(timePolicyInter);
   Logger.dbg('T value:'+t);
   if (t != null) {
      VlocityOpenInterface timePolicyImpl = (VlocityOpenInterface)t.newInstance();
      Map<String, Object> timePolicyInput = new Map<String, Object>();
      Map<String, Object> timePolicyOuput = new Map<String, Object>();
      // Filter price adjustments that are Action = 'Add'
      List<SObject> inputAdjList = new List<SObject>();
      for (SObject so : priceAdjList)
      {
         if (so.get(nameSpacePrefix+'Action__c') == 'Add')
         {
            inputAdjList.add(so);
         }
      }
      if (parent.getSObjectType() == Order.sObjectType)
      {
         timePolicyInput.put('Type', 'AddToOrder');
         timePolicyInput.put('OrderId', parent.Id);
         timePolicyInput.put('OrderPriceAdjustmentList', inputAdjList);
      }
      else if (parent.getSObjectType() == Quote.sObjectType)
      {
         timePolicyInput.put('Type', 'AddToQuote');
         timePolicyInput.put('QuoteId', parent.Id);
         timePolicyInput.put('QuotePriceAdjustmentList', inputAdjList);
      }
      if (isLogging)
      {
         doLog('Time Policy Calc input', timePolicyInput, true);
      }
      timePolicyImpl.invokeMethod('setStartEndTimes',timePolicyInput, timePolicyOuput, null);
   }
}
private Id getPriceListId(SObject parent)
{
   Id priceListId;
   try
   {
      priceListId = (Id)parent.get(nameSpacePrefix + 'PriceListId__c');
   }
   catch (Exception ex)
      {
         doLog('No Price List Id found.', parent, true);
      }
      return priceListId;
   }
private void getPricingElementPrices(SObject parent,
   String itemObjectName,
   List<SObject> itemList,
   Map<String, Object> contextMap,
   Map<Id, SObject> updateList)
{
   Id priceListId = getPriceListId(parent);
   if (priceListId == null)
      {
         throw new PricingElementServiceException('No Price List Id found.');
      }
   Set<Id> prodIds = new Set<Id>();
   Datetime currentDt = Datetime.now();
   // Create hierarchy of PricingServiceResult objects
   populateHierarchyMaps(parent, itemList, currentDt);
   String currencySymbol = '';
   if (contextMap != null)
   {
      currencySymbol = (String)contextMap.get('currencySymbol');
   }
   // Get associated Pricing Elements
   Map<Id, Map<String, List<PricingElementBase>>> priceElemMap = getPricingElementsWrappers(currentDt, new List<Id>(prodIds), parent, priceListId);
   if (isLogging)
   {
      doLog('getPricingElementPrices priceElemMap:', priceElemMap, true);
   }
   getAppliedPromotions();
   // TODO Move to Price Adjustment Service
   // get associated Price Adjustments
   Map<String, Object> priceAdjInput = new Map<String, Object>();
   priceAdjInput.put('ItemObjectName', itemObjectName);
   priceAdjInput.put('ItemIds', itemIds);
   priceAdjInput.put('SortBy', 'CreatedDate,'+NAMESPACEPREFIX+'Sequence__c');
   priceAdjInput.put('ParentId', parent.Id);
   Map<String, Object> priceAdjOptions = new Map<String, Object>();
   priceAdjOptions.put('IncludeParentOnlyAdjs', true);
   priceAdjMap =
   PricingComponentSelector.getLineItemPricingAdjustments(priceAdjInput, priceAdjOptions);
   if (isLogging)
   {
      doLog('getPricingElementPrices priceAdjMap:', priceAdjMap, true);
   }
   if (priceAdjMap != null)
   {
      for (Id idKey: priceAdjMap.keySet())
   {
      PricingServiceResult priceResult = pricingResultMap.get(idKey);
      if (priceResult != null)
      {
         priceResult.addPriceAdjustments(priceAdjMap.get(idKey));
      }
   }
}
// get the product with price components
Map<String, List<PricingElementBase>> promoKeyMap;
List<PricingElementBase> promoComps;
List<PricingElementBase> priceElems;
Map<String, PricingElementBase> promoCompsMap;
Map<String, List<PricingElementBase>> pWrapperMap;
Id productId, rootProductId;
for (SObject item : itemList)
{
   PricingServiceResult priceResult = pricingResultMap.get(item.Id);
      // Skip deleted assetized items
      if (priceResult.provisioningStatus == 'Deleted') continue;
      if (priceResult.isRefresh())
      {
for (String key : priceResult.pricingVariableCodeToValueMap.keySet())
      {
         if (key != 'LINE_QUANTITY' && key != 'OT_STD_PRC_DISC_PCT_MAN' && key != 'REC_MNTH_STD_PRC_DISC_PCT_MAN')
         {
            priceResult.pricingVariableCodeToValueMap.put(key, 0.00);
         }
      }
   }
if (priceResult.parentLineNumber != null)
{
   PricingServiceResult parentResult =
   pricingResultMap.get(((SObject)lineNumToItemMap.get(priceResult.parentLineNumber)).Id);
   parentResult.addChild(priceResult);
}
productId = (Id)((SObject)item.getSObject('PricebookEntry')).get('Product2Id');
String lineNum = (String)item.get(nameSpacePrefix + 'LineNumber__c');
SObject rootItem = lineNumToItemMap.get(rootLineNumMap.get(lineNum));
if (isLogging)
{
   doLog('lineNumber:', lineNum, false);
   doLog('rootItem:', rootItem, true);
}
if (rootItem != null)
{
   rootProductId = (Id)((Sobject)rootItem.getSObject('PricebookEntry')).get('Product2Id');
}
else
{
   rootProductId = null;
}
pWrapperMap = priceElemMap.get(productId);
if (pWrapperMap != null)
{
   priceElems = pWrapperMap.get(STR_CHARGES);
   if (priceElems != null && !priceElems.isEmpty())
   {
      Map<String, Object> ctxMap = new Map<String, Object>();
      ctxMap.put('OfferId', null);
      ctxMap.put('PromotionId', null);
      ctxMap.put('PriceListId', priceListId);
      if (lineNum != rootLineNumMap.get(lineNum))
      {
         ctxMap.put('OfferId', rootProductId);
      }
         applyPrices(parent, item, priceElems, promoCompsMap, currencySymbol, ctxMap, priceResult,
         updateList, currentDt, pWrapperMap);
      }
   }
   priceResult.synch(updateList);
   promoComps = null;
   promoKeyMap = null;
}
calculateRollups(itemList, hierarchyMap, lineNumToItemMap, pricingResultMap, rootLineNumbers, updateList);
//createPriceAdjustments(parent, pricingResultMap, createList);
}
private void getAppliedPromotions()
{
   Map<Id, List<Object>> promoInfoMap = PricingComponentSelector.getItemPromotionInfo(itemIds);
   if (!promoInfoMap.isEmpty())
   {
      for (Id itemId : promoInfoMap.keySet())
      {
         List<Object> promoInfoList = promoInfoMap.get(itemId);
         if (promoInfoList != null && !promoInfoList.isEmpty())
         {
            PricingServiceResult pr = pricingResultMap.get(itemId);
            if (pr != null)
         {
            pr.setAppliedPromoInfo(promoInfoList);
         }
      }
   }
      promoInfoMap.clear();
   }
}
private Map<Id, Map<String, List<PricingElementBase>>> getPricingElementsWrappers(Datetime pricingDateTime, List<Id> prodIds, SObject parent, Id priceListId)
{
   TightestMatchServiceImplementation tightestMatchService = new TightestMatchServiceImplementation();
   Map<String, Object> input = new Map<String, Object>();
   Map<String, Object> output = new Map<String, Object>();
   Map<String, Object> options = new Map<String, Object>();
   input.put('priceListId', priceListId);
   input.put('parent', parent);
   input.put('pricingDateTime', pricingDateTime);
   input.put('prodIds', prodIds);
   tightestMatchService.invokeMethod('TighestMatchPriceListEntries', input, output, options);
   List<PriceListEntry__c> bestMatchPLEs = (List<PriceListEntry__c>)output.get('bestMatchPLEs');
   if (isLogging)
   {
      doLog('bestMatchPLEs: ', bestMatchPLEs, true);
   }
   return PricingComponentSelector.getPricingElements(bestMatchPLEs, pleIdToWrapperMap);
}
private void applyPrices (SObject parent,
   SObject item,
   List<PricingElementBase> pElemList,
   Map<String, PricingElementBase> promoCompsMap,
   String currencySymbol,
   Map<String, Object> contextMap,
   PricingServiceResult priceResult,
   Map<Id, SObject> updateList,
   Datetime priceDate,
   Map<String, List<PricingElementBase>> pWrapperMap)
{
   if (isLogging)
   {
      doLog('getPrices priceResult before: ', priceResult, true);
      doLog('getPrices contextMap: ', contextMap, true);
   }
   for (PricingElementBase pc : pElemList)
   {
      if (isLogging)
   {
      doLog('getPrices priceListEntryId: ', pc.priceListEntryId, false);
   }
   priceResult.setItemValue(pc);
   }
      Map<Id, PricingElementBase> pElemOverrides = pleIdToWrapperMap.get(STR_OVERRIDES);
      Map<Id, PricingElementBase> pElemAdjustments = pleIdToWrapperMap.get(STR_ADJUSTMENTS);
      if (priceResult.offerOverridePriceAdjIds != null)
      {
for (Id priceAdjId : priceResult.offerOverridePriceAdjIds)
      {
         Id pleId = priceResult.getPriceAdjPriceListEntryId(priceAdjId);
         if (pleId != null)
         {
            if (pElemOverrides != null)
            {
               PricingElementBase pe = pElemOverrides.get(pleId);
               if (pe != null)
               {
                  if (isLogging)
                  {
                     doLog('getPrices override priceListEntryId: ', pe.priceListEntryId, false);
                  }
                  priceResult.setItemOverrideValue(pe, PricingServiceResult.PricingSource.Offer);
                  continue;
               }
            }
         }
      }
   }
   if (priceResult.offerAdjPriceAdjIds != null)
   {
      for (Id priceAdjId : priceResult.offerAdjPriceAdjIds)
      {
         Id pleId = priceResult.getPriceAdjPriceListEntryId(priceAdjId);
         if (pleId != null)
         {
            if (pElemAdjustments != null)
            {
               PricingElementBase pe = pElemAdjustments.get(pleId);
               if (pe != null)
               {
                  if (isLogging)
               {
                     doLog('getPrices adjustment priceListEntryId: ', pe.priceListEntryId, false);
               }
               priceResult.setItemAdjustmentValue(pe, PricingServiceResult.PricingSource.Offer);
               continue;
            }
         }
      }
   }
}
   for (PricingElementBase pe : findPriceElements(pWrapperMap.get(STR_OVERRIDES), contextMap))
   {
      if (isLogging)
      {
         doLog('getPrices override priceListEntryId: ', pe.priceListEntryId, false);
      }
      if (priceResult.offerPLEIds.contains(pe.priceListEntryId)) continue;
      priceResult.setItemOverrideValue(pe, PricingServiceResult.PricingSource.Offer);
   }
   for (PricingElementBase pe : findPriceElements(pWrapperMap.get(STR_ADJUSTMENTS), contextMap))
   {
   if (isLogging)
   {
      doLog('getPrices adjustment priceListEntryId: ', pe.priceListEntryId, false);
   }
      if (priceResult.offerPLEIds.contains(pe.priceListEntryId)) continue;
      priceResult.setItemAdjustmentValue(pe, PricingServiceResult.PricingSource.Offer);
   }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This example has been truncated. This implementation is not designed to be replicated.

**Related Implementations**

- DefaultPricingImplementationDefaultPricingImplementation
- PricingRulesFlowImplementation
- PricingElementServiceImplementationHPricingElementServiceImplementationH
- DefaultTimePolicyImplementation
- TightestMatchServiceImplementation (Not documented because it is a public class)