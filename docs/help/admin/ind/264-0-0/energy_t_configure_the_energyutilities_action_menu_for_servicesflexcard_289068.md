---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7522c57cae15296b50d5c6500d345622995d2eac84d97b543a86fda26fedc1fa
title: Configure the Energy & Utilities Action Menu for Services FlexCard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_configure_the_energyutilities_action_menu_for_servicesflexcard_289068.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_configure_the_energyutilities_action_menu_for_servicesflexcard_289068.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d1a61fd9cf589f9959be8680128ec0952bbb871bb5432d8a53114cb116d3582
description: The Overview tab lists all the services that the account holder has subscribed to such as electricity, water, and gas. Each of these services is displayed as a FlexCard, which has an associated action menu. You can configure this menu to display specific actions.
products:
  - Energy and Utilities
release: "264"
---
# Configure the Energy & Utilities Action Menu for Services FlexCard

The Overview tab lists all the services that the account holder has subscribed to such as electricity, water, and gas. Each of these services is displayed as a FlexCard, which has an associated action menu. You can configure this menu to display specific actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note

If you have Salesforce Industries Enterprise Product Catalog (EPC), Configure, Price, and Quote (CPQ), and valid Assets created using MultiSite or CPQ Order flow in your org, Asset Based Ordering (ABO) actions such as Change to Quote, Change to Order and Move are automatically displayed in the service card action menu. However, if you do not have EPC, CPQ, and valid assets configured, you will see an empty action menu.

You can modify the action menu based on your requirements.

1. Log in to your org.
2. In the AppLauncher, select **OmniScript FlexCards**.
3. In Find In Page, search VEEEnergyServicesChildFlexCard and open the latest version.
4. Click **New Version**.
5. If you have configured CPQ, EPC, and valid assets in your org, select the drop-down with condition **RootItem not equals to NA**.
    
    ![Configure the Energy and Utilities action menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/add_flexcard_action_menu_not_na.png)
6. If you do NOT have CPQ, EPC and valid assets configured in your org, select the drop-down with condition **RootItem equals to NA**.
    
    ![Configure the action menu if you have not configured EPC or CPQ for Energy and Utilities.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/add_flexcard_action_menu_equal_na.png)
7. Click **Add Action Menu** to add or modify new actions to the drop-down. To learn more about adding new actions, see [Add a Menu to a FlexCard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_menu_to_a_flexcard_30859.htm&type=5&language=en_US).
8. Click **Activate**.

The new actions are now displayed in the service Action menu.