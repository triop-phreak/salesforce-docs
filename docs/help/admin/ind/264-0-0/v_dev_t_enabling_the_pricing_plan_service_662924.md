---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d4c068cf01bd0874c340fcf4e6098010eb5e92a35aad8f01d66abaee15a6a73
title: Enabling the Pricing Plan Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_enabling_the_pricing_plan_service_662924.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_enabling_the_pricing_plan_service_662924.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0cf5ef6927cb8e3ac0af648e6470e989b9c4f9e4260ae1501372e8366529452
description: "To configure the service, you must import the default pricing plan DataPack, enable the custom setting, and set the implementation:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enabling the Pricing Plan Service

To configure the service, you must import the default pricing plan DataPack, enable the custom setting, and set the implementation:

1. If you have not already done so, run the Install Default Pricing Plan Data EPC job. For more information, see Administration Jobs Reference for ​Salesforce Industries Communications, Media, and Energy Administration Jobs Reference for ​Salesforce Industries Communications, Media, and Energy.
2. To verify that you have installed the default pricing plans data:
    
    - Go to Vlocity Product Console.
    - Next to Pricing Plan, click **Search**.
    - In **Search Pricing Plan**, enter Default Pricing Plan.
3. If you have not already done so, add the DefaultPricingPlan CPQ Configuration setting and set it to the appropriate pricing plan. For more information, see Setting CPQ Configuration SettingsCPQ Configuration Settings Reference.
    
    The value for this setting is the code for the pricing plan. You can define a pricing plan in the Vlocity Product Console. By default, the pricing plan code is `DEFAULT_PRICING_PLAN`.
4. Set PricingPlanService as the implementation for the PricingInterface. For more information, see Set an ImplementationSetting an Implementation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If PricingPlanService is not listed, run the Interface Implementation Maintenance (Merge)Interface Implementation Maintenance (Merge) job.