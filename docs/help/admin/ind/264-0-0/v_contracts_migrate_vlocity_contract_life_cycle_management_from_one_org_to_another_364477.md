---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86f91ce8250927e6346861750ab75f2add8b363ecd6195547473797595eae0e8
title: Migrate Vlocity Contract Life Cycle Management From One Org to Another
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_migrate_vlocity_contract_life_cycle_management_from_one_org_to_another_364477.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_migrate_vlocity_contract_life_cycle_management_from_one_org_to_another_364477.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b39d1a1ca8f9e1bca37baf088e4ece97897f3f2a6cc653bc657d938ece35585
description: You might test Vlocity CLM in a sandbox org, but then implement it on a production org. You can migrate Vlocity CLM from one org to another.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Migrate Vlocity Contract Life Cycle Management From One Org to Another

You might test Vlocity CLM in a sandbox org, but then implement it on a production org. You can migrate Vlocity CLM from one org to another.

To migrate Vlocity CLM from one org to another:

1. In the source sandbox, follow these steps:
    1. Upload all Apex classes, fields, and other custom items to the new org using changeset or another process.
    2. Export the latest active Omniscript using the Omniscript Designer. For more information, see [Exporting Omniscripts](https://help.salesforce.com/s/articleview?id=xcloud.os_exporting_omniscripts.htm&type=5).
    3. Export the Vlocity Actions for contracts. For more information, see [Exporting Vlocity Actions for Contracts](https://help.salesforce.com/s/articleView?id=ind.v_contracts_exporting_vlocity_actions_for_contracts_364519.htm&release=264.0.0&type=5 "To export an Action, ycheck out an Action and edit the layout, add a custom Import/Export button, and export the action in a DataPack.").
    4. Export the Vlocity Cards. For more information, see [Exporting Vlocity Layouts and Cards](https://help.salesforce.com/s/articleView?id=ind.v_contracts_exporting_vlocity_layouts_and_cards_364582.htm&release=264.0.0&type=5 "When migrating to a new org, you must export any applicable Vlocity Cards framework components, particularly those that you modified. The Vlocity Cards Framework supports versioning for all components (layouts, cards and templates). Only active versions are exported.").
    5. Export the Vlocity Templates. For more information, see [Exporting Vlocity Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_exporting_vlocity_templates_364639.htm&release=264.0.0&type=5 "When migrating to a new org, you must export any Vlocity Templates you are using, especially if you modified them.").
    6. Create a DataPack. For more information, see [Creating a DataPack](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_datapack_364681.htm&release=264.0.0&type=5 "To create a DataPack:").
2. In the post-deployment org, follow these steps:
    1. Deactivate any contract Rules. For more information, see [Deactivate a Rule](https://help.salesforce.com/s/articleView?id=ind.v_contracts_deactivate_a_rule.htm&release=264.0.0&type=5 "You can deactivate rules. You want to deactivate rules when migrating Vlocity CLM to another org, for example.").
    2. Import the DataPack and activate its components. For more information, see [Importing a DataPack](https://help.salesforce.com/s/articleView?id=ind.v_contracts_importing_a_datapack_364739.htm&release=264.0.0&type=5 "Before importing a DataPack, go to Vlocity Cards and Vlocity Omniscript Designer to deactivate any layouts that could be affected by the import. You may also need to deactivate any Vlocity Templates that could be affected by the import.").
    3. Check and add custom settings. Ensure that the settings listed in [Vlocity CLM Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_clm_custom_settings_368284.htm&release=264.0.0&type=5 "There are two types of custom settings—those you set for the entire org and those you set at the Contract Type level. This table summarizes the Vlocity CLM Custom Settings.").
    4. Re-create any contract-related Calculation procedures. For more information, see [Calculation Procedures Overview](https://help.salesforce.com/s/articleview?id=xcloud.os_calculation_procedures_overview.htm&type=5).

- **[Exporting Vlocity Actions for Contracts](https://help.salesforce.com/s/articleView?id=ind.v_contracts_exporting_vlocity_actions_for_contracts_364519.htm&release=264.0.0&type=5)**  
    To export an Action, ycheck out an Action and edit the layout, add a custom Import/Export button, and export the action in a DataPack.
- **[Exporting Vlocity Layouts and Cards](https://help.salesforce.com/s/articleView?id=ind.v_contracts_exporting_vlocity_layouts_and_cards_364582.htm&release=264.0.0&type=5)**  
    When migrating to a new org, you must export any applicable Vlocity Cards framework components, particularly those that you modified. The Vlocity Cards Framework supports versioning for all components (layouts, cards and templates). Only active versions are exported.
- **[Exporting Vlocity Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_exporting_vlocity_templates_364639.htm&release=264.0.0&type=5)**  
    When migrating to a new org, you must export any Vlocity Templates you are using, especially if you modified them.
- **[Creating a DataPack](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_datapack_364681.htm&release=264.0.0&type=5)**  
    To create a DataPack:
- **[Deactivate a Rule](https://help.salesforce.com/s/articleView?id=ind.v_contracts_deactivate_a_rule.htm&release=264.0.0&type=5)**  
    You can deactivate rules. You want to deactivate rules when migrating Vlocity CLM to another org, for example.
- **[Importing a DataPack](https://help.salesforce.com/s/articleView?id=ind.v_contracts_importing_a_datapack_364739.htm&release=264.0.0&type=5)**  
    Before importing a DataPack, go to Vlocity Cards and Vlocity Omniscript Designer to deactivate any layouts that could be affected by the import. You may also need to deactivate any Vlocity Templates that could be affected by the import.