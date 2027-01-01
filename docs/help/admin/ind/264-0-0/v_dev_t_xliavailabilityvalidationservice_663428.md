---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a0b4a5a95f2bb92fa43d56d7a4ed018a70f32d3000d999198df9d60a57dbd36
title: XLIAvailabilityValidationService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_xliavailabilityvalidationservice_663428.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xliavailabilityvalidationservice_663428.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d26f339a9a1a5957377017b61315b49e1c6f660a23de7ff0dda5ff2df52311e0
description: The XLIAvailabilityValidationService invokes availability rules to validate line items in the input list (parentList) of opportunities, orders, and quotes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# XLIAvailabilityValidationService

The XLIAvailabilityValidationService invokes availability rules to validate line items in the input list (parentList) of opportunities, orders, and quotes.

**Interface**

VlocityOpenInterface

**Input Parameters**

methodName

Type: String

Not currently used.

parentList

The key of the list of parent objects in the `inputMap`. The parent object may be Opportunity, Order, or Quote.

inputType

The sObject to be validated—Opportunity, Order, or Quote.

**Output Parameters**

Validation\_Results

The validation result key in `outMap`. Validation contains a map of the parent ID from the input parentList with the `XLIItemValidationResults`.

XLIValidationResults

The validation results for each item in parentList.

**Sample Code**

```
public with sharing class XLIAvailabilityValidationService extends XLIValidationServiceBase implements VlocityOpenInterface {
   public XLIAvailabilityValidationService() {
      super();
   }
   public Boolean invokeMethod(String methodName, Map<String, Object> inputMap, Map<String, Object> outMap, Map<String, Object> options) {
      Map<String, Object> validationOutputMap = executeValidation(inputMap);
      XLIValidationResults validationResults = processValidationResults(inputMap, validationOutputMap);
      outMap.put(XLIValidationResults.KEY_VALIDATION_RESULTS, validationResults);
      return true;
   }
   protected override List<Id> getRuleIds() {
      List<Id> ruleIds = new List<Id> ();
      String query = 'SELECT Id FROM Rule_c WHERE Typec IN (\'Availability\') AND ObjectName_c=\''
      childObjectType '\'';
      Logger.dbg('XLIAvailabilityValidationService.getRuleIds().RuleQuery=' + query);
      Rule__c[] rules = Database.query(query);
      for (Rule__c rule: rules) {
         ruleIds.add(rule.Id);
      }
      return ruleIds;
   }
}
```

**Related Implementations**

- XLIBatchValidationConfiguration
- XLIBatchValidationNotificationXLIBatchValidationNotification
- XLIConfigurationValidationServiceXLIConfigurationValidationService
- XLIEligibilityValidationServiceXLIEligibilityValidationService
- XLIMergeServiceXLIMergeService
- XLIPricingValidationServiceXLIPricingValidationService