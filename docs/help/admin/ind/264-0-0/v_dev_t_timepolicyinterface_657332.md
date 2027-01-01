---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ff4b62ad6573b928f33858dc270b181e56334f53febc6ff4db6f4a17ee1c2ef
title: TimePolicyInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_timepolicyinterface_657332.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_timepolicyinterface_657332.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23425f473a371faff5c7ed853390a2a981f9ab5b44fb5083fa670a40b93d8d80
description: The TimePolicyInterface calculates the start and end dates for certain records based on the context and given input.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# TimePolicyInterface

The TimePolicyInterface calculates the start and end dates for certain records based on the context and given input.

**Type**

Loosely typed

**Triggered When**

Adding a promotion to the cart, creating price adjustments, creating assets, and creating an order from assets trigger the TimePolicyInterface.

**Called In**

The following classes call the TimePolicyInterface:

- CpqAddCartPromotionItemActionV2.cls
- CpqPriceAdjustmentCartItemActionV2.cls
- CreateAsset.cls
- CreateOrder.cls
- ObjectsClonerController.cls
- PricingElementServiceImplementation.cls

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344568e132">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d344568e138">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d344568e132 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d344568e138 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">global Boolean invokeMethod(String methodName, Map&lt;String,Object&gt; inputMap, Map&lt;String,Object&gt; outMap, Map&lt;String,Object&gt; options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultTimePolicyImplementationDefaultTimePolicyImplementation

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, setStartEndTimes sets the start and end times for the given objects.

inputMap

Required

Type: Map<String, Object>

The input map contains the following:

- calcType
    
    Type: String
    
    Required
    
    Options:
    
    - `AddToOrder`: Called when adding an item to the order cart, does respective time plan calculation
    - `AddToQuote`: Called when adding an item to the quote cart, does respective time plan calculation
    - `AddToOpportunity`: Called when adding an item to an opportunity cart, does respective time plan calculation

- OpportunityId
    
    Type: Id
    
    Optional
    
    ID of opportunity
- PromotionId
    
    Type: Id
    
    Optional
    
    ID of promotion that was added to the cart
- AppliedPromotion
    
    Type: OpportunityAppliedPromotion\_\_c, QuoteAppliedPromotion\_\_c, or OrderAppliedPromotion\_\_c
    
    Optional
    
    AppliedPromotion object associated with the promotion that was added
- OpportunityPriceAdjustmentList
    
    Type: List<OpportunityPriceAdjustment\_\_c>
    
    Optional
    
    List of price adjustment objects associated with the opportunity
- OrderPriceAdjustmentList
    
    Type: List<OrderPriceAdjustment\_\_c>
    
    Optional
    
    List of price adjustment objects associated with the order
- QuotePriceAdjustmentList
    
    Type: List<QuotePriceAdjustment\_\_c>
    
    Optional
    
    List of price adjustment objects associated with the quote
- OrderId
    
    Type: Id
    
    Optional
    
    ID of order
- QuoteId
    
    Type: Id
    
    Optional
    
    ID of quote

**Output Parameters**

None

**Sample Implementation**

```
global with sharing class DefaultTimePolicyImplementation implements VlocityOpenInterface {
   public enum CalculationMode {STARTMODE, ENDMODE}
      global Boolean invokeMethod(String methodName, Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options) {
         Boolean success = true;
         try {
            if (methodName == 'setStartEndTimes') {
               if (outMap == null) {
                  outMap = new Map<String, Object>();
               }
               setStartEndTimes(inputMap, outMap);
            }
         } catch (Exception e) {
            System.debug(LoggingLevel.ERROR,'exception::::' + e);
            System.debug(LoggingLevel.ERROR,'Exception stack trace:::::' + e.getStackTraceString());
            Map<String, Object> errors = new Map<String, Object>();
            errors.put('Exception message',e.getMessage());
            errors.put('Exception stack trace', e.getStackTraceString());
            outMap.put('Error', errors);
            success = false;
         }
         return success;
      }
      /* Given some inputs, calculate and set the start and end times for the given Object
      * Input includes:
      *
      */
      public static void setStartEndTimes(Map<String, Object> inputMap, Map<String, Object> outMap) {
         String calcType = (String) inputMap.get('Type');
         if (calcType == 'AddToOrder') {
            // came from adding item to Order cart, do respective time plan calculation
            calcStartEndOrder(inputMap);
         }
         else if (calcType == 'AddToQuote') {
            // came from adding item to Quote cart, do respective time plan calculation
            calcStartEndQuote(inputMap);
         } else if(calcType == 'AddToOpportunity') {
            // came from adding item to Opportunity cart, do respective time plan calculation
            calcStartEndOpportunity(inputMap);
         }
         else if (calcType == 'CreateAsset') {
            // came from creating Assets, do respective time plan calculation
            calcStartEndAsset(inputMap);
         }
         else if (calcType == 'QuoteToOrder') {
            // came from creating Order from Quote, do respective time plan calculation
            //TODO: implement function
         }
         else if (calcType == 'ActivateAssets') {
            // came from Activating Assets, do respective time plan calculation
            //TODO: implement function
         } else {
            System.debug(LoggingLevel.ERROR,'Exception::::: Time Policy calculation Type undefined');
         }
      }
   /*
   * Start/End time calculation after adding item to Opportunity
   */
   public static void calcStartEndOpportunity(Map<String, Object> inputMap) {
      Id opportunityId = (Id) inputMap.get('OpportunityId');
      Id promoId = (Id) inputMap.get('PromotionId');
      OpportunityAppliedPromotion__c appliedPromo = (OpportunityAppliedPromotion__c) inputMap.get('AppliedPromotion');
      List<OpportunityPriceAdjustment__c> opportunityPriceAdjList = (List<OpportunityPriceAdjustment__c>) inputMap.get('OpportunityPriceAdjustmentList');
      Set<Id> timePolicyIds = new Set<Id>();
      Set<Id> timePlanIds = new Set<Id>();
      Promotion__c promo;
      >if (promoId != null)
      {
         //Get time plans and policies from Promotion object
         promo = [SELECT Id,BenefitTimePlanId__c,BenefitTimePolicyId__c,DurationTimePlanId__c,DurationTimePolicyId__c FROM Promotion__c WHERE Id =: promoId];
         timePolicyIds.add(promo.DurationTimePolicyId__c);
         timePolicyIds.add(promo.BenefitTimePolicyId__c);
         timePlanIds.add(promo.DurationTimePlanId__c);
         timePlanIds.add(promo.BenefitTimePlanId__c);
      }
      Map<Id, Id> pleIdToTimePlanId = new Map<Id, Id>();
      Map<Id, Id> pleIdToTimePolicyId = new Map<Id, Id>();
      if (opportunityPriceAdjList != null && !opportunityPriceAdjList.isEmpty())
      {
         Set<Id> pleIds = new Set<Id>();
         for (OpportunityPriceAdjustment__c opa : opportunityPriceAdjList)
         {
            if (opa.PriceListEntryId__c != null)
            {
               pleIds.add(opa.PriceListEntryId__c);
            }
         }
         if (!pleIds.isEmpty())
         {
            List<PriceListEntry__c> pleList = [SELECT Id, TimePlanId__c, TimePolicyId__c FROM PriceListEntry__c WHERE Id IN :pleIds];
            for (PriceListEntry__c ple : pleList)
            {
            if (ple.TimePlanId__c != null)
            {
               timePlanIds.add(ple.TimePlanId__c);
               pleIdToTimePlanId.put(ple.Id, ple.TimePlanId__c);
            }
            if (ple.TimePolicyId__c != null)
            {
               timePolicyIds.add(ple.TimePolicyId__c);
               pleIdToTimePolicyId.put(ple.Id, ple.TimePolicyId__c);
            }
         }
      }
   }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This example has been truncated. To see more, go to the Apex classes in your org and click DefaultTimePolicyImplementation.