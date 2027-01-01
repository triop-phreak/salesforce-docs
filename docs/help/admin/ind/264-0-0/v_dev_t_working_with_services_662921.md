---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 641ccf2a6e2bb41feb899bb9f626f64b56acae49ed1eb549c8524ade552ae0f6
title: Working with Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_working_with_services_662921.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_working_with_services_662921.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee96f4cf01e8c7853ff35f5db4c4826bda3b64b3fbcb9942affb9197b8f1fc24
description: Services are Apex classes that implement interfaces. Service descriptions include the implemented interface, other implementations of the same interface, and often sample code. Some service descriptions include the type, signature, methods, input parameters, and output parameters. For service descriptions that don't, see the interface descriptions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Working with Services

Services are Apex classes that implement interfaces. Service descriptions include the implemented interface, other implementations of the same interface, and often sample code. Some service descriptions include the type, signature, methods, input parameters, and output parameters. For service descriptions that don't, see the interface descriptions.

- **[Enabling the Pricing Plan Service](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_enabling_the_pricing_plan_service_662924.htm&release=264.0.0&type=5)**  
    To configure the service, you must import the default pricing plan DataPack, enable the custom setting, and set the implementation:
- **[AttributeAssignmentRuleService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_attributeassignmentruleservice_662959.htm&release=264.0.0&type=5)**  
    Run attribute assignment rules for a specific record or as a batch job for an sObject type.
- **[ContextRuleService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextruleservice_662969.htm&release=264.0.0&type=5)**  
    Evaluate rule conditions through the FormulaParser to qualify objects like Promotions and Products or to identify action sets when a penalty action occurs.
- **[ContextService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextservice_662980.htm&release=264.0.0&type=5)**  
    Set the current user context so rules can be evaluated based on the current value of the context dimensions.
- **[Integration Procedure Invocation from Apex](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_integrationprocedureservice_662990.htm&release=264.0.0&type=5)**  
    Starting with Summer’ 25, use the ConnectAPI.OmniDesignerConnect.integrationProcedureExecute(ipName, apexInput) Connect API for Integration Procedure calls from the IntegrationProcedureService Apex class.
- **[PricingMatrixCalculationService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingmatrixcalculationservice_663125.htm&release=264.0.0&type=5)**  
    Invoke calculation procedures. It is the default service that OmniScript uses for calculation actions. You can also use it as part of any Apex class in which you want to call a pricing calculation.
- **[PricingPlanService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingplanservice_663175.htm&release=264.0.0&type=5)**  
    Executes pricing steps that are defined as methods in VlocityOpenInterface implementations. The default pricing steps are implemented by the default implementation ( DefaultPricingPlanImplementationDefaultPricingPlanImplementation).
- **[SetCartItemExternalPriceService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_setcartitemexternalpriceservice_663188.htm&release=264.0.0&type=5)**  
    The SetCartItemExternalPriceService is a VlocityOpenInterface implementation. You can use it only when the PricingElementServiceImplementation is the active pricing implementation associated with the PricingInterface. SetCartItemExternalPriceService sets prices that come from a process or service external to pricing elements. Setting recurring and one-time charges using this service enables the advanced pricing module to track and manage prices that do not come from a price list. The SetCartItemExternalPriceService is instantiated and invoked directly in the PricingElementServiceImplementation hook custom Apex code to set the external prices before the PricingElementServiceImplementation priceLineItems method is invoked.
- **[TranslationService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_translationservice_663249.htm&release=264.0.0&type=5)**  
    Returns string translations and translations for specified Salesforce object fields. To create string translations, go to the Vlocity Product ConsoleCreate Products in the Product Console. To define translations for object fields, go to the Vlocity CMT Administration tab.
- **[XLIMergeService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xlimergeservice_663289.htm&release=264.0.0&type=5)**  
    Merge opportunity, order, and quote line items. The XLIMergeService implementation supports mergeRoots, mergeItemsToRoot, mergeFromParent, and mergeRootsInParent.
- **[XLIPricingValidationService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xlipricingvalidationservice_663378.htm&release=264.0.0&type=5)**  
    Invoke pricing rules to validate line items in the input list (parentList) of Opportunities, Orders, and Quotes.
- **[XLIAvailabilityValidationService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xliavailabilityvalidationservice_663428.htm&release=264.0.0&type=5)**  
    The XLIAvailabilityValidationService invokes availability rules to validate line items in the input list (parentList) of opportunities, orders, and quotes.
- **[XLIEligibilityValidationService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xlieligibilityvalidationservice_663482.htm&release=264.0.0&type=5)**  
    Invoke eligibility rules to validate line items in the input list (parentList) of opportunities, orders, and quotes.
- **[XLIConfigurationValidationService](https://help.salesforce.com/s/articleView?id=ind.v_dev_t_xliconfigurationvalidationservice_663532.htm&release=264.0.0&type=5)**  
    Invoke compatibility rules to validate line items in the input list (parentList) of opportunities, orders, and quotes.