---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af3a0584a3423f3514f69134c4659882a738e7d45188f6e37998b5ee65ed01eb
title: ProductEligibilityOpenInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_producteligibilityopeninterface_656601.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_producteligibilityopeninterface_656601.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0970e4f51cf485243c23abfe058c609f5922d365d3e4df8bc8e89335babe01bb
description: The ProductEligibilityOpenInterface returns the items in the product list with a qualification flag and a message for each disqualified item. The interface accepts the header object and a list of price book entries and returns a list of item wrappers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ProductEligibilityOpenInterface

The ProductEligibilityOpenInterface returns the items in the product list with a qualification flag and a message for each disqualified item. The interface accepts the header object and a list of price book entries and returns a list of item wrappers.

**Type**

Loosely typed

**Triggered When**

The ProductEligibilityOpenInterface is triggered when presenting a list of products in the Opportunity Manager, Order Manager, Quote Manager, or Vlocity Cart.

**Called In**

The getProducts method in OrderManagement calls the ProductEligibilityOpenInterface.

The ProductConfigurationController checks if the includeineligible custom setting is True. If True, it calls the ProductListUtility.getAllEligibilityProducts method. The ProductListUtility.getAllEligibilityProducts method gets the implementation associated with the ProductEligibilityOpenInterface and calls the getAllEligibilityProducts method on the implementation.

The following is the data flow for availability and eligibility:

1. AdvProductSearchController
2. ProductListUtility.getProducts
3. ProductAvailabilityInterface
4. getAvailableProducts
5. ProductEligibilityInterface
6. getEligibleProducts

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101370e163">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101370e169">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d101370e163 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d101370e169 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map&lt;String,Object&gt; input, Map&lt;String,Object&gt; output, Map&lt;String,Object&gt; options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultEligibilityOpenImplementationDefaultEligibilityOpenImplementation wraps the input price book entries in an ItemWrapper list and returns the output without modification, using the parameter outputMap.

**Other Implementations**

The EligibilityFlowOpenImplementationEligibilityFlowOpenImplementation uses the Eligibility Rules flow, which executes defined eligibility rules.

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, getAllEligibleProducts

input

Required

Type: Map<String, Object>

The input map includes the following:

- parentItem
    
    Type: sObject
    
    The parent context header item¬—Opportunity, Order, or Quote
- pricebookEntryList
    
    Type: List<PricebookEntry>
    
    List of price book entries

output

Required

Type: Map<String, Object>

The output map contains the parameter itemWrapperList of type List<ItemWrapper>, which is a list of Price Book Entry objects where the isQualified flag is set and the errors string list is populated for disqualified items.

options

Required

Type: Map<String, Object>

Null

**Output Parameters**

None

**Sample Implementation**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The following code does not include a namespace. You must change any referenced package component to refer to the appropriate namespace.

```
global with sharing class SampleEligibilityOpenImplementation implements VlocityOpenInterface
{
   global Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outputMap, Map<string, object> options)
   {
      Boolean success = true;
      try
      {
         if(methodName == 'getAllEligibilityProducts')
         {
            doEligibility(inputMap, outputMap);
         }
      }
      catch(Exception e)
      {
         success = false;
         outputMap.put('error', e.getMessage());
         outputMap.put('itemWrapperList', new  List<ItemWrapper>());
      }
      return success;
   }
   private void doEligibility(Map<string, object> inputMap, Map<string, object> outputMap)
   {
      SObject item = (SObject)inputMap.get('parentItem');
      List<PriceBookEntry> pricebookEntryList = (List<PricebookEntry>)inputMap.get('pricebookEntryList');
      List<ItemWrapper> result = new  List<ItemWrapper>();
      for(Integer index = 0; index < pricebookEntryList.size(); index++)
      {
         // Wrap the price book entry with an ItemWrapper
         ItemWrapper wrapper = new  ItemWrapper(pricebookEntryList[index]);
         result.add(wrapper);
         // Uncomment the commented lines below to see the test eligibility message appear in the UI. isQualified = false means not eligible.
         // wrapper.isQualified = false;
         // wrapper.errors = new List<String>{'This is a test eligibility message. This item is not eligible.'};
      }
      // Return the list of ItemWrappers in the output
      outputMap.put('itemWrapperList', result);
   }
}
```