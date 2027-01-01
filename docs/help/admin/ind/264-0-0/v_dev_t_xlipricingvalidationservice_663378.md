---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61eb896d6a0503802ce192bf85354936326db5172968ddc0be23ad584602de26
title: XLIPricingValidationService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_xlipricingvalidationservice_663378.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xlipricingvalidationservice_663378.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 514a248d7a08576652b330682722d3074793a859344b082366539a29d3d9c055
description: Invoke pricing rules to validate line items in the input list (parentList) of Opportunities, Orders, and Quotes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# XLIPricingValidationService

Invoke pricing rules to validate line items in the input list (parentList) of Opportunities, Orders, and Quotes.

**Interface**

VlocityOpenInterface

**Input Parameters**

methodName

Not currently used

parentList

The key of the list of parent objects in the `inputMap`. The parent object may be Opportunity, Order, or Quote

inputType

The sObject to be validated—Opportunity, Order, or Quote

**Output Parameters**

Validation\_Results

The validation result key in `outMap`. Validation contains a map of the parent ID from the input parentList with the `XLIItemValidationResults`.

XLIValidationResults

The validation results for each item in the parentList.

**Sample Code**

```
public with sharing class XLIPricingValidationService extends XLIValidationServiceBase implements VlocityOpenInterface {
   public Boolean invokeMethod(String methodName, Map<String, Object> inputMap, Map<String, Object> outMap, Map<String, Object> options) {
      Map<String, Object> validationOutputMap = executeValidation(inputMap);
      XLIValidationResults validationResults = processValidationResults(inputMap, validationOutputMap);
      outMap.put(XLIValidationResults.KEY_VALIDATION_RESULTS, validationResults);
      return true;
   }
   protected override List<Id> getRuleIds() {
      List<Id> ruleIds = new List<Id> ();
      String query = 'SELECT Id FROM Rule_c WHERE Typec IN (\'Pricing\') AND ObjectName_c=\''
      childObjectType '\'';
      Logger.dbg('XLIPricingValidationService.getRuleIds().RuleQuery=' + query);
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
- XLIConfigurationValidationServiceXLIConfigurationValidationService
- XLIEligibilityValidationServiceXLIEligibilityValidationService
- XLIMergeServiceXLIMergeService