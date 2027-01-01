---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d993372b0457338de34a4f4aa2ea229a6d9f9d95d2291c07c2804927e056cb91
title: XLIConfigurationValidationService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_xliconfigurationvalidationservice_663532.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xliconfigurationvalidationservice_663532.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b5686e19d826e8ff7f2075fa0617e6b570237c8c458d62ff914c685fbd0b3a
description: Invoke compatibility rules to validate line items in the input list (parentList) of opportunities, orders, and quotes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# XLIConfigurationValidationService

Invoke compatibility rules to validate line items in the input list (parentList) of opportunities, orders, and quotes.

**Interface**

VlocityOpenInterface

**Input Parameters**

methodName

Not currently used

parentList

The key of the list of parent objects in the `inputMap`. The parent object may be Opportunity, Order, or Quote.

inputType

The sObject to be validated—Opportunity, Order, or Quote

**Output Parameters**

Validation\_Results

The validation result key in `outMap`. Validation contains a map of the parent ID from the input parentList with the `XLIItemValidationResults`.

XLIValidationResults

The validation results for each item in the parentList.

**Sample Code**

```
public with sharing class XLIConfigurationValidationService extends XLIValidationServiceBase implements VlocityOpenInterface {
   public Boolean invokeMethod(String methodName, Map<String, Object> inputMap, Map<String, Object> outMap, Map<String, Object> options) {
      Map<String, Object> validationOutputMap = executeValidation(inputMap);
      XLIValidationResults validationResults = processValidationResults(inputMap, validationOutputMap);
      outMap.put(XLIValidationResults.KEY_VALIDATION_RESULTS, validationResults);
      return true;
   }
   protected override List<Id> getRuleIds() {
      List<Id> ruleIds = new List<Id> ();
      String query = 'SELECT Id FROM Rule_c WHERE Typec IN (\'Configuration\') AND ObjectName_c=\''
      childObjectType '\'';
      Logger.dbg('XLIConfigurationValidationService.getRuleIds().RuleQuery=' + query);
      Rule__c[] rules = Database.query(query);
      for (Rule__c rule: rules) {
         ruleIds.add(rule.Id);
      }
      return ruleIds;
   }
}
```

**Related Implementations**

- XLIAvailabilityValidationServiceXLIAvailabilityValidationService
- XLIBatchValidationConfiguration
- XLIBatchValidationNotificationXLIBatchValidationNotification
- XLIEligibilityValidationServiceXLIEligibilityValidationService
- XLIMergeServiceXLIMergeService
- XLIPricingValidationServiceXLIPricingValidationService