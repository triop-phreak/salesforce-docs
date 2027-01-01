---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35e894ab636082aa3a078d57114802829e64f465122c1f8d71968e2e204317a5
title: PricingInitialization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricinginitialization_662317.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricinginitialization_662317.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3ae64f7c03c6ad695d36b294b143de82e64b4981aaa12d7a649edddf5cf286e
description: The PricingInitialization implementation is a wrapper class that calls the default pricing implementation through the custom action in flows.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PricingInitialization

The PricingInitialization implementation is a wrapper class that calls the default pricing implementation through the custom action in flows.

**CustomAction Dialog Box**

![CustomAction Dialog Box showing PricingInitialization in className](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/customaction.png)

**Interface**

VlocityOpenInterface

**Parameters**

The PricingInitialization implementation does not require any input through the custom action in the flow. It operates against the line items list included in the flow map.

**Sample Code**

```
global with sharing class PricingInitialization implements VlocityOpenInterface {
   global Boolean invokeMethod(String methodName, Map < String, Object > input, Map < String, Object > output, Map < String, Object > options) {
      if (methodName.equals('executeCustomAction')) {
         return executeCustomAction(input, output, options);
      }
      return true;
   }
   private Boolean executeCustomAction(Map < String, Object > inputMap, Map < String, Object > outputMap, Map < String, Object > optionsMap) {
      Map < String, Object > flowMap = (Map < String, Object > ) inputMap.get('flowMap');
      String nsp = ApplicationUtilities.getNamespacePrefix();
      List < Sobject > itemList = (List < SObject > ) flowMap.get('itemList');
      SObject parent = (SObject) flowMap.get('parent');
      DefaultPricingImplementation defaultPricing = new DefaultPricingImplementation();
      defaultPricing.priceLineItems(parent, itemList);
      return true;
   }
}
```

**Related Implementations**

None