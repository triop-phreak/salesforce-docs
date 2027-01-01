---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cbda446f1f55e601fb139c5442f7af68a8dd0c7a87acdfbb54d681cf8723472
title: Replacing Plans from the Asset Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_replacing_plans_from_the_asset_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_replacing_plans_from_the_asset_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2224fd51ca493dca26325065cdcabd427796bdeab2b780f9660d51df7f02ce45
description: For Spring '22 and later, replacing plans supports bulk processing. With bulk processing, you can select multiple existing plans and create a quote or order for them. You can then choose to replace plans one at a time or a group of plans all at once. For example, say you want to move all customers on a broadband plan to an improved plan, you can select all such plans and upgrade your customers in a single order or quote.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Replacing Plans from the Asset Viewer

For Spring '22 and later, replacing plans supports bulk processing. With bulk processing, you can select multiple existing plans and create a quote or order for them. You can then choose to replace plans one at a time or a group of plans all at once. For example, say you want to move all customers on a broadband plan to an improved plan, you can select all such plans and upgrade your customers in a single order or quote.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Bulk Replace and Bulk Update feature have been certified in Standard Run time along with classic API's.

Bulk processing support for change of plans have several benefits:

- Upgrade, downgrade, or disconnect multiple plans for multiple subscribers, service locations, and Telco network sites.
- Grouping of plans by offer ID which reduces the number of clicks to create an order or quote.
- Ability to search for plans on the Offer Selection page.
- Support for changing of plans in massive transaction volumes.
- Retain the existing configuration when changing plans.
- Completely update the configuration of plans when you replace plans.

Replacing a product works with any eligibility rules that you’ve defined. You can only replace plans depending on your customer's eligibility to change plans.

## Replacing Plans Using a Quote from the Asset Viewer

Use the asset viewer to create a quote and replace plans in bulk.

1. In **Quick Find**, enter **Accounts**, and then click **Accounts**. The **Account** tab is displayed.
2. Click the account for which you want to update the assets.
3. Click the **Assets** subtab.
4. Select the plans that you want to update.
5. Click **Select an Action**.
6. Click **Change to Quote**.
7. To create a quote:
    1. Click **New Quote.**
    2. In the **Quote Name** field, enter a name for the quote.
    3. For the Opportunity Type, select either **New Opportunity** or **Add to Existing Opportunity.**
    4. Select the price list that you want to use to price the assets. If the assets aren't defined on the price list, CPQ displays an error.
    5. Under Assets Action Type, click **Change Plan**.
8. To add assets to an existing quote:
    1. Click **Add to Existing Quote.**
    2. Search for the quote to which you want to add these assets.
    3. Under Assets Action Type, click **Change Plan**.
9. Click **Continue**.
    
    CPQ displays groups of assets that you can select. CPQ groups the assets based on the offer ID.
10. Select the group of assets that you want to update and click **Next**.
    
    Based on your selection, CPQ displays the list of available and eligible offers for the group of assets. CPQ populates the offers from enterprise catalog using the offer ID.
11. From the list of plans, select the new plan that you want for the group.
    
    You can also search for the plan that you want to select.
12. Click **Next**.
13. You can either retain the existing configuration of your plan or configure the plan from scratch:
    
    - If you want to keep the existing configuration, select **Keep**.
    - If you want to configure the attributes of the plan, select **Replace**.
14. Enter the required attributes for the plans that you chose.
15. Review the changes and click **Start Bulk Replace Job**. CPQ validates and prices the bulk changes and displays the cart.
16. If there are other groups of assets to update, click **Select Asset Group for Bulk Change**.
17. Repeat these steps for all remaining groups of assets.
18. Click **Submit Quote**.

## Replacing Plans Using an Order from the Asset Viewer

Use the asset viewer to create an order to replace plans in bulk.

1. In **Quick Find**, enter **Accounts**, and then click **Accounts**. The **Account** tab is displayed.
2. Click the account for which you want to update the plans.
3. Click the **Assets** subtab.
4. Select the plans that you want to update.
5. Click **Select an Action**.
6. Click **Change to Order**.
7. To create an order:
    1. Click **New Order**.
    2. In the **Order Name** field, enter a name for the order.
    3. Select a start date for the order.
    4. Select a status.
    5. Select the price list that you want to use to price the assets. If the assets aren't defined on the price list, CPQ displays an error.
    6. Select the requested date and time to submit the order.
    7. Under Assets Action Type, click **Change Plan**.
8. To add assets to an existing order:
    1. Click **Add to Existing Order.**
    2. Search for an order.
    3. Under Assets Action Type, click **Change Plan**.
    4. Under Assets Update Method, ensure that **Bulk** is selected. If you select **One at a time**, the assets are processed sequentially and the bulk processing feature isn't used.
9. Click **Continue**.
    
    CPQ displays groups of assets that you can select. CPQ groups the assets based on the offer ID.
10. Select the group of assets that you want to update and click **Next**.
    
    Based on your selection, CPQ displays the list of available and eligible offers for the group of assets. CPQ populates the offers from enterprise catalog using the offer ID.
11. From the list of plans, select the new plan that you want for the group.
    
    You can also search for the plan that you want to select.
12. Click **Next**.
13. You can either retain the existing configuration of your plan or configure the plan from scratch:
    
    - If you want to keep the existing configuration, select **Keep**.
    - If you want to configure the attributes of the plan, select **Replace**.
14. Enter the required attributes for the plans that you chose.
15. Review the changes and click **Start Bulk Replace Job**. CPQ validates and prices the bulk changes and displays the cart.
16. If there are other groups of assets to update, click **Select Asset Group for Bulk Change**.
17. Repeat steps for all remaining groups of assets.
18. Click **Submit Order**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    To create an order line item with the correct asset ID in the Bulk Replace Job, include the setting SingleFdoMode=true in the CPQ Configuration.