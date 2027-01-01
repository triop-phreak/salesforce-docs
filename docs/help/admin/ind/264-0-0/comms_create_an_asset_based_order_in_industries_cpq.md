---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 681ecbaad7638a6191575184b0d1448fdc16cede0e0c058f355c41023cc6aa4a
title: Create an Asset-Based Order in Industries CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_asset_based_order_in_industries_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_asset_based_order_in_industries_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8422c0d27cde714692178d83d85f9784d006fd7a5806f62bcef6b133da08c1fb
description: You can update or delete multiple assets by creating an asset-based order. You can either create an order or add the assets to an existing order. After moving the assets to a order, Industries CPQ groups the assets based on the offer ID. You can then update the assets of different accounts. Since the assets are grouped, you can perform different operations on the entire group in one flow. For example, you can modify the upload speed of multiple internet plans in an account.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an Asset-Based Order in Industries CPQ

You can update or delete multiple assets by creating an asset-based order. You can either create an order or add the assets to an existing order. After moving the assets to a order, Industries CPQ groups the assets based on the offer ID. You can then update the assets of different accounts. Since the assets are grouped, you can perform different operations on the entire group in one flow. For example, you can modify the upload speed of multiple internet plans in an account.

1. Locate the account for which you want to update the assets.
2. Click the **Assets** subtab.
3. Select the assets that you want to update.
4. Click **Select an Action**.
5. Click **Change to Order**.
6. To create an order:
    1. Click **New Order.**
    2. In the **Order Name** field, enter a name for the order.
    3. Select a start date for the order.
    4. Select a status.
    5. Select the price list that you want to use to price the assets. If the assets aren't defined on the price list, CPQ displays an error.
    6. Select the requested date and time to submit the order.
    7. Under Assets Action Type, ensure that **Change Assets** is selected.
    8. Under Assets Update Method, ensure that **Bulk** is selected. If you select **One at a time**, the assets are processed sequentially and the bulk processing feature isn't used.
7. To add assets to an existing order:
    1. Click **Add to Existing Order.**
    2. Search for an order.
    3. Under Assets Action Type, ensure that **Change Assets** is selected.
    4. Under Assets Update Method, ensure that **Bulk** is selected. If you select **One at a time**, the assets are processed sequentially and the bulk processing feature isn't used.
8. Click **Continue**.
    
    CPQ displays groups of assets based on the offer id of the asset.
9. Select the group of assets that you want to update and click **Next**.
    
    Based on the asset offer ID, CPQ populates the asset enterprise catalog definition.
10. By default, **No Change** is selected for all line items. Depending on the bulk action that you want to perform, do one of the following:
    
    - To bulk add assets, click the **Add** button and then, under Action, select **Bulk Add**.
    - To bulk update assets, for the property that you want to update, click the radio button and enter the new value for the property.
    - To bulk delete assets, select **Bulk Delete**. You can delete the asset root bundle or optional child bundles.
11. If an attribute value is required and there is no default value specified in the catalog, you can enter values for them while ensuring that they don't change by selecting the **No Change** Action.
12. Click **Next**.
13. Review the changes and click **Start Bulk Updates Job**. CPQ validates and prices the bulk changes and displays the cart.
14. If there are other groups of assets to update, click **Select Asset Group for Bulk Change**.
15. Repeat steps 9 to 14 for all remaining groups of assets.

To check the status of bulk processing operations, see [View the Status of Asset-Based Orders](https://help.salesforce.com/s/articleView?id=ind.comms_view_the_status_of_asset_based_orders.htm&release=264.0.0&type=5 "Bulk processing of assets uses notifications to inform you about changes to the state of a bulk processing operation. For example, when you start a bulk processing operation, you receive a notification informing you that the job has started.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note After you run a Bulk Update in the LWC cart, a temporary order is created. This temporary order captures all the information, such as list of order items and their configurations, from the LWC cart, and transfers that information to the main cart. This order isn’t intended for customers.