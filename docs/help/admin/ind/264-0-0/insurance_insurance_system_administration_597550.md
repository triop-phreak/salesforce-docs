---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a81a284e968b10bba05d3645627b588c3567979905b984525500f04ae9da599
title: Insurance Apex Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_system_administration_597550.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_system_administration_597550.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2c8b73cbdefb9374b869c0b0158cf7feb42a931a461782466d24ad4d3d4e5f9
description: Depending on how you use Insurance, you might need to perform additional tasks after installation, such as creating and modifying Custom Settings.
products:
  - Insurance
release: "264"
---
# Insurance Apex Triggers

Depending on how you use Insurance, you might need to perform additional tasks after installation, such as creating and modifying Custom Settings.

- **[Learn About Apex Triggers](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_apex_triggers_597553.htm&release=264.0.0&type=5)**  
    A trigger is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.
- **[Enabling and Disabling Vlocity Apex Triggers](https://help.salesforce.com/s/articleView?id=ind.insurance_enabling_and_disabling_vlocity_apex_triggers_597899.htm&release=264.0.0&type=5)**  
    You can use Salesforce Custom Settings to enable or disable Vlocity Apex triggers.
- **[Apex Triggers for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_apex_triggers_for_insurance_597956.htm&release=264.0.0&type=5)**  
    A trigger is Apex code that runs before or after a specific data manipulation language (DML) event occurs, such as before the insertion or after the deletion of records in a database. Salesforce stores triggers as metadata. By modifying Salesforce custom settings, you can enable and disable Insurance Apex triggers as required by your implementation.
- **[Creating the InsuranceProduct Trigger Insurance Configuration Custom Setting](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_the_insuranceproduct_trigger_insurance_configuration_customsetting_598077.htm&release=264.0.0&type=5)**  
    In addition to the InsuranceProductTrigger, you also need to enable an Insurance Configuration Setup Custom Setting to turn on the trigger.
- **[Creating the PolicyAsset Trigger Insurance Configuration Custom Settings](https://help.salesforce.com/s/articleView?id=ind.insurance_creating_the_policyasset_trigger_insurance_configuration_custom_settings_598117.htm&release=264.0.0&type=5)**  
    The PolicyAsset trigger supports the automatic creation of the policyholder relationship in a contact center use case. This trigger uses Insurance Configuration Custom Settings rather than a Trigger Setup Custom Setting to turn it on or off.