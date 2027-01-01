---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c686fe46bca64e3fec3cd9a24b55b47abab25d3976fa52687e5f9c69822b43
title: DiscountActivation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_discountactivation_653467.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_discountactivation_653467.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b55046a6b76eaa4b6b294b927c9a3bc12583de6d61f7b74097a3d5c9778961b
description: Activates cart-added discounts on checkout, activation of a frame contract, or both. Changes the value of the discount’s Status__c field to Activated.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DiscountActivation

Activates cart-added discounts on checkout, activation of a frame contract, or both. Changes the value of the discount’s Status\_\_c field to Activated.

**Type**

Loosely typed

**Triggered When**

This interface is triggered upon cart checkout if discounts are present in the cart or if a frame contract specifies discounts.

**Called In**

This interface is called by the cart’s checkout APICheck Status of the Cart or the frame contract's OmniScript.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39227e56">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39227e62">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d39227e56 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d39227e62 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">sObject Boolean invokeMethod(String methodName, Map&lt;String, Object&gt; input, Map&lt;String, Object&gt; output, Map&lt;String, Object&gt; options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

DefaultDiscountActivationImplementationDefaultDiscountActivationImplementation

**Other Implementations**

None

**Input Parameters**

cartId

Required

Type: Id

The ID of the cart being checked out. For a contract, this is the ID of the cart that created the frame contract.

discountIds

Required

Type: List<Id>

The IDs of the cart-added discounts that need to be activated. Overrides the discountTypes parameter.

discountTypes

Required

Type: List<String>

A list of discount types from the cart that need to be activated. Possible values are Contract, Account, and Order.

**Output Parameters**

None

**Sample Implementation**

```
global class SampleDiscountActivationImplementation implements VlocityOpenInterface {
   public static final String CART_ID_KEY = 'cartId';
   public static final String DISCOUNT_TYPES_KEY = 'discountTypes';
   public static final String DISCOUNT_IDS_KEY = 'discountIds';
   global Boolean invokeMethod(String methodName,
            Map<String, Object> input,
            Map<String, Object> output,
            Map<String, Object> options) {
      try {
         if (methodName == 'executeActivation') {
            executeActivation(input, output, options);
         }
         return True;
      } catch (Exception ex) {
         System.debug(LoggingLevel.ERROR, ex);
         System.debug(LoggingLevel.ERROR, ex.getStackTraceString());
         output.put('errors', true);
         output.put('errorResult', ex.getMessage());
         return false;
      }
   }
   private void executeActivation(Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
      // Get cart Id, discountIds, and discountTypes
      Id cartId = (Id) input.get(CART_ID_KEY);
      List<Id> discountIds = (List<Id>) input.get(DISCOUNT_IDS_KEY);
      LIST<String> discountTypes = (List<String>) input.get(DISCOUNT_TYPES_KEY);
      if (cartId == null) {
         return;
      }
      //
      String query = getDefaultDiscountsQuery(cartId);
      if (discountIds != null && !discountIds.isEmpty()) {
         //
         query += ' AND Id IN :discountIds';
      } else if (discountTypes != null && !discountTypes.isEmpty()) {
         //
         query += ' AND DiscountType__c IN :discountTypes';
      }
      List<SObject> discountSObjList = Database.query(query);
      if (discountSObjList != null && !discountSObjList.isEmpty()) {
         updateDiscounts(discountSObjList, 'Activated');
         update discountSObjList;
      }
   }
   private void updateDiscounts(List<SObject> discountList, String status) {
      if (discountList != null) {
         for (SObject oneDiscount : discountList) {
            oneDiscount.put('Status__c', status);
         }
      }
   }
   private String getDefaultDiscountsQuery(Id cartId) {
      String cartObjName = String.valueOf(cartId.getSobjectType());
      String discountObjName = cartObjName + 'Discount__c';
      List<String> fields = new List<String> {'Id', 'Name', 'Action__c', 'DiscountType__c', 'Status__c'};
      String query = 'SELECT ' + String.join(fields, ',') + ' FROM ' + discountObjName;
         query += ' WHERE ' + cartObjName + 'Id__c = :cartId AND Status__c = \'Not Activated\'';
      return query;
   }
}
```