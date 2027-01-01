---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffbf455b21dec66718054ea9fd0de462c0bd62e4517f315551bbc71deeba7763
title: ProductAvailabilityInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_productavailabilityinterface_656135.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productavailabilityinterface_656135.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc106bcebc3d834a5941d4e17e240382c3630db5b8845de8bf66352a74fda1d8
description: The ProductAvailabilityInterface returns a filtered list of available products, usually based on the geographical address for an account.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ProductAvailabilityInterface

The ProductAvailabilityInterface returns a filtered list of available products, usually based on the geographical address for an account.

**Type**

Strongly typed

**Triggered When**

The ProductAvailabilityInterface is triggered when the customer begins the product selection process.

**Called In**

The getProducts method in OrderManagement calls the ProductAvailabilityInterface.

The ProductConfigurationController checks if the CPQ Configuration Setup custom setting includeineligible is True. If the custom setting does not exist or is False, the ProductConfigurationController calls the ProductListUtility.getProducts method. The ProductListUtility.getProducts method gets the implementation associated with the ProductAvailabilityInterface and calls getAvailableProducts on the implementation.

If the includeineligible custom setting is true, the ProductConfigurationController follows the calling class path in the AvailabilityRulesFlowOpenImplementation.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94466e179">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94466e185">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d94466e179 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d94466e185 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List&lt;PricebookEntry&gt; getAvailableProducts(SObject item, List&lt;PricebookEntry&gt; retval)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultProductAvailabilityImplementationDefaultProductAvailabilityImplementation returns input as output, without modification.

**Other Implementations**

- The AvailabilityRulesFlowImplementationAvailabilityRulesFlowImplementation runs the active Availability Rules that are defined in the Availability Rules flow.
- The FilterAvailabilityImplementationFilterAvailabilityImplementation runs all active availability rules for the opportunity, order, or quote.
- The LocaleProductAvailabilityLocaleProductAvailability implementation looks up all line items the shipping postal code and state. It checks the Products Not Available related list entries for the postal code and state against each product in the price book.

**Input Parameters**

item

Required

Type: sObject

The parent object—Opportunity, Order, or Quote. The shipping address may be used for locale information.

retval

Required

Type: List<PriceBookEntry> retval

List of price book entries to evaluate

**Output Parameters**

List

Type: List<PriceBookEntry>

Filtered list of qualified price book entries

**Sample Implementation**

```
global with sharing class DefaultProductAvailabilityImplementation implements GlobalInterfaces.ProductAvailabilityInterface
{
   global List<PriceBookEntry> getAvailableProducts(SObject item, List<PriceBookEntry> retval)
   {
      if(retval == null || (retval != null && retval.size() == 0))
      {
         retval = new  List<PriceBookEntry>();
         try
         {
            Id itemId = (Id)item.get('Pricebook2Id');
            retval = [SELECT
               Id,
               Pricebook2Id,
               Product2Id,
               ProductCode,
               Product2.Type__c,
               Product2.SubType__c,
               Product2.Description,
               UnitPrice,
               Name,
               Product2.Name,
               Product2.JSONAttribute__c,
               RecurringPrice__c,
               IsActive
            FROM
               PricebookEntry
            WHERE
               Pricebook2Id = : itemId AND (Product2.recordTypeId = null OR Product2.recordType.DeveloperName = 'Product')];
         }
         catch(Exception e)
         {
            throw e;
         }
      }
      return retval;
   }
}
```