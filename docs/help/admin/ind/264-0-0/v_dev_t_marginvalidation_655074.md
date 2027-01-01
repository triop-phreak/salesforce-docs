---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88eaed039864cf2ca241b249a511b14a73e0ff66dd25f69fb18b0bfe6c4e2128
title: MarginValidation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_marginvalidation_655074.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_marginvalidation_655074.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6863fcf229d033ea453e3ed976ff7000b96501d631c7b6304eadcdcd1cf4e5f9
description: Validates OneTimeMargin__c and RecurringMargin__c data and puts any error message in the CpqPricingMessage__c field.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# MarginValidation

Validates OneTimeMargin\_\_c and RecurringMargin\_\_c data and puts any error message in the CpqPricingMessage\_\_c field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180438e24">
            <p style="margin-bottom:0;">Validation Logic</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180438e29">
            <p style="margin-bottom:0;">Default Message Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Validation Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d180438e24 ">
            <p>(oneTimeMargin &gt; oneTimeMarginUpperBound) ||</p>
            <p style="margin-bottom:0;">(oneTimeMargin &lt; oneTimeMarginLowerBound)</p>
          </td>
          <td data-label="Default Message Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d180438e29 ">
            <p style="margin-bottom:0;">One time margin must be between 5% and 10%.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Validation Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d180438e24 ">
            <p>(recurringMargin &gt; recurringMarginUpperBound ||</p>
            <p style="margin-bottom:0;">recurringMargin &lt; recurringMarginLowerBound)</p>
          </td>
          <td data-label="Default Message Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d180438e29 ">
            <p style="margin-bottom:0;">Recurring margin must be between 5% and 10%.</p>
          </td>
        </tr>
      </tbody>
    </table>

If you are creating your own implementation, you can write your own logic to validate OneTimeMargin and RecurringMargin data. Make sure to write the error messages to the CpqPricingMessage\_\_c field.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180438e93">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180438e99">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d180438e93 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d180438e99 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">sObject Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultMarginValidationImplementationDefaultMarginValidationImplementation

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

lineItemIdToMarginRangeMap

Required

Type: Map<Id, Map<String, Object>>

The Id identifies the line item. The Map<String, Decimal> map expects these keys:

- OneTimeMarginLowerBound
- OneTimeMarginUpperBound
- RecurringMarginLowerBound
- RecurringMarginUpperBound

**Output Parameters**

None, but make sure to write any error message to the CpqPricingMessage\_\_c field. Here is a typical message example:

`OneTimeMargin: One time margin must be between -5.0% and 5.0%. | RecurringMargin: Recurring margin must be between 10.0% and 20.0%.`

**Sample Implementation**

```
global class CustomMarginValidationImplementation implements vlocity_cmt.VlocityOpenInterface {
   private static String ONE_TIME_MARGIN_PREFIX = 'OneTimeMargin';
   private static String RECURRING_MARGIN_PREFIX = 'RecurringMargin';
   private static String nsp = 'vlocity_cmt__';
   /*
   * invoke method.
   */
   public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> 
         output, Map<String, Object> options) {
      if (methodName.equals('validateMarginRange')) {
         validateMarginRange(input, output, options);
         return true;
      }
      return false;
   }
 
   /*
   * validate margin ranges.
   *
   */
   private void validateMarginRange(Map<String, Object> input, Map<String, Object> output,
         Map<String, Object> options) {
      List<SObject> lineItemList = (List<SObject>) input.get('lineItemList');
      //map, which has margin range details.
      Map<Id, Map<String, Object>> itemIdTomarginRangeMap = (Map<Id, Map<String, Object>>)
         input.get('lineItemIdToMarginRangeMap');
      for (SObject item : lineItemList) {
         String oneTimeMarginMessage = null;
         String recurringMarginMessage = null;
         Id lineItemId = (Id) item.get('Id');
         //margin range map also has all output columns of martix.
         Map<String, Object> marginRangeMap = itemIdTomarginRangeMap.get(lineItemId);
         if (marginRangeMap != null) {
            Decimal oneTimeMargin = (Decimal) item.get(nsp + 'OneTimeMargin__c');
            Decimal recurringMargin = (Decimal) item.get(nsp + 'RecurringMargin__c');
            Decimal oneTimeMarginLowerBound = (Decimal) marginRangeMap.get('OneTimeMarginLowerBound');
            Decimal oneTimeMarginUpperBound = (Decimal) marginRangeMap.get('OneTimeMarginUpperBound');
            Decimal recurringMarginLowerBound = (Decimal) marginRangeMap.get('RecurringMarginLowerBound');
            Decimal recurringMarginUpperBound = (Decimal) marginRangeMap.get('RecurringMarginUpperBound');
            if (oneTimeMarginLowerBound != null && oneTimeMarginUpperBound != null &&
               (oneTimeMargin > oneTimeMarginUpperBound || oneTimeMargin < oneTimeMarginLowerBound)) {
                  oneTimeMarginMessage = ONE_TIME_MARGIN_PREFIX + ':' + 'One time margin must be 
                  between ' + oneTimeMarginLowerBound + ' and ' + oneTimeMarginUpperBound + '.';
            }
            if (recurringMarginLowerBound != null && recurringMarginUpperBound != null &&
               (recurringMargin > recurringMarginUpperBound || 
               recurringMargin < recurringMarginLowerBound)) {
                  recurringMarginMessage = RECURRING_MARGIN_PREFIX + ':' + 'Recurring margin must be 
                  between ' + recurringMarginLowerBound
                  + ' and ' + recurringMarginUpperBound + '.';
            }
         }
 
         //read previous message and update
         String message = (String) item.get(nsp + 'CpqPricingMessage__c');
         List<String> errorList = new List<String>();
         if (String.isNotBlank(message)) {
            List<String> messageList = message.split('\\|');
            for (String m : messageList) {
               List<String> mList = m.split(':');
               if (mList.size() > 1) {
                  if (!mList[0].equals(ONE_TIME_MARGIN_PREFIX) &&
                     !mList[0].equals(RECURRING_MARGIN_PREFIX)) {
                     errorList.add(m);
                  }
               }
            }
         }
         if (oneTimeMarginMessage != null) {
            errorList.add(oneTimeMarginMessage);
         }
         if (recurringMarginMessage != null) {
            errorList.add(recurringMarginMessage);
         }
         //update pricing message.
         if (errorList.isEmpty()) {
            item.put(nsp + 'CpqPricingMessage__c', null);
         } else {
            item.put(nsp + 'CpqPricingMessage__c', String.join(errorList, '|'));
         }
      }
   }
}
```