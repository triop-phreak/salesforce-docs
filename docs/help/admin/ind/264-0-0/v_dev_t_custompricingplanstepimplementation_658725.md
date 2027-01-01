---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43b629c0c801cb7b66ab2b9ccd50fcec90097e654dc43c650df4a0e24d4ea22a
title: CustomPricingPlanStepImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_custompricingplanstepimplementation_658725.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_custompricingplanstepimplementation_658725.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1975d161c9b37886c17edab3307ed7737fcb6e551e174c9002e3d37a8496d51d
description: Given a set of line items and attributes, use the pricing matrix to determine their prices. Called using VlocityOpenInterface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CustomPricingPlanStepImplementation

Given a set of line items and attributes, use the pricing matrix to determine their prices. Called using VlocityOpenInterface.

**Type**

Strongly typed

**Triggered When**

A custom pricing step that calls CustomPricingPlanStepImpl is executed.

**Called In**

The PricingPlanService class.

**Default Implementation**

The CustomPricingPlanStepImplementation calls the GetMatrixPrice method, which contains the logic for using the pricing matrix to determine the price for a specified product and set of attributes.

**Other Implementations**

None

**Input Parameters**

A map containing the following key/value pairs:

- ProcedureName: (Required) The name of the calculation procedure containing the matrix.
- MatrixName: (Required) The name of the matrix containing the attribute-based prices.
- RangeFields: (Optional) Used in range pricing. Semicolon-delimited list of numeric line item fields.
- RangeAttributes: (Optional) Used in range pricing. Semicolon-delimited list of numeric range attributes.
- Path{n}: (Optional) Used in target pricing to disambiguate products that have the same name. Path format: RootProduct<Parent1<Parent2<...<Product

**Output Parameters**

A map containing the pricing results for the specified products and attributes.

**Sample Implementation**

```
global with sharing class CustomPricingPlanStepImpl implements vlocity_cmt.VlocityOpenInterface {
 global Boolean invokeMethod(String methodName,
  Map<String, Object> input,
  Map<String, Object> output,
  Map<String, Object> options) {
  if (methodName == 'GetMatrixPrice') {
   getMatrixPrice(input, output, options);
  }
  return true;
 }
 private void getMatrixPrice(Map<String, Object> input,
  Map<String, Object> output,
  Map<String, Object> options) {
  SObject parent = (SObject) vlocity_cmt.PricingPlanService.getFromPricingContext('Parent');
  List<SObject> itemList = (List<SObject> ) vlocity_cmt.PricingPlanService.getFromPricingContext('LineItemList');
  // Do nothing if there are no items
  if (itemList == null || itemList.isEmpty()) return;
  // If this is the first getMatrixPrice step, clear the external price flag
  Boolean clearExternalPriceFlag = (Boolean) vlocity_cmt.PricingPlanService.getFromPricingContext('ClearExternalPriceFlag');
  System.debug('ClearExternalPriceFlag: ' + clearExternalPriceFlag);
  if (clearExternalPriceFlag == null) {
   clearExternalPriceFlag = true;
   // Do not clear the external price flag for subsequent calls to getMatrixPrice
   vlocity_cmt.PricingPlanService.putInPricingContext('ClearExternalPriceFlag', false);
  }
  Map<String, Object> priceHelperInput = new Map<String, Object> ();
  Map<String, Object> priceHelperOutput = new Map<String, Object> ();
  Map<String, Object> priceHelperOptions = new Map<String, Object> ();
  priceHelperInput.put('Parent', parent);
  priceHelperInput.put('ItemList', itemList);
  priceHelperInput.put('ClearExternalPriceFlag', clearExternalPriceFlag);
  priceHelperInput.putAll(input);
  // create the matrix input rows from the itemList
  PricingPlanHelper priceHelper = new PricingPlanHelper();
  priceHelper.invokeMethod('GetCalculationProcedurePrice', priceHelperInput, priceHelperOutput, priceHelperOptions);
  if (priceHelperOutput.get('error') != null) {
   output.put('error', priceHelperOutput.get('error'));
  }
 }
}
```