---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 411eb9148372f20f36dbc6c2d224daf577e31ac5ea468ec3bda15b18f2c4c14b
title: View Customer Consumption Data in a Partner Business Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-track-consumption.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-track-consumption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5cefe37635cc082e5e25f1314db15dbcc41d8825cce8b895fcb23faff4e8f19
products:
  - AppExchange
---
# View Customer Consumption Data in a Partner Business Org

Access a self-service, near-real-time view of your customers’ consumption directly within your Partner Business Org (PBO).

Powered by Digital Wallet, the consumption cards view enables you to understand usage trends, identify upsell opportunities, and take action when customer usage is low. Consumption data is updated in near-real-time at intervals throughout the day. This information empowers you to proactively offer additional credit packages, accelerate expansion revenue, and ensure your customers never face service interruptions.

Use the [Consumption Product Ordering Guide](https://1.salesforce-partners.com/l/902521/2025-12-16/wyx89/902521/1765912690gqJq28dY/COA_Consumption_Product_Ordering_Guide_.pdf) to navigate the Channel Order Application (COA) and the processes essential for managing a consumption-based business. You can now place orders for consumption-based products directly within your COA.

## Required Permissions

All partner users must be assigned the COA Admin or COA User permission set. For users who aren't assigned the out-of-the-box System Administrator profile, they also require the “View Customer Consumption Data” system permission in a permission set or custom profile.

## Access Requirements

The View Consumption Cards button appears on a customer record if these conditions are met:

- The customer org is active.
- The customer bought a Digital Wallet-enabled product, such as Data Services Credits or Flex Credits. See Salesforce Help: [Digital Wallet-Enabled Consumption-Based Products](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&language=en_US&type=5) for a list of consumption-based products.
- The customer purchased all their Salesforce consumption-based products exclusively from you. The entitlements must be active and not modified via a reduction order.
- You are assigned the required permissions to access consumption card data.

If a customer purchases consumption entitlements from Salesforce or another vendor, you lose access to see their consumption card data. If you have questions, contact your Partner Account Manager.

## Add a Customers Tab in the Partner Order App

To quickly navigate to your customers in the Partner Order app, add a Customers tab.

1. From Setup, find and select **Tabs**.
2. Click **New** to create a custom object tab.
   1. For Object, select **Customer**.
   2. For Tab Style, select **People**.
   3. Make sure tab visibility is set to `Default On` for the appropriate profiles.
   4. Add the tab to the Partner Order app, then click **Save**.

## View Customer Consumption Cards

Before you begin, did you add a Customers tab to the Partner Order app? If you don’t create a Customers tab, you can access customer consumption cards via the [Service Orders](https://developer.salesforce.com/docs/platform/isvforce/guide/partner-track-consumption.md#view-customer-consumption-cards-via-service-orders) tab.

1. From App Launcher, find and select **Partner Order**.
2. Click the Customers tab and select a customer record.
3. Click **View Consumption Cards**.  
   The consumption view displays all consumption cards for products that the customer purchased from you.
   - See Salesforce Help: [Monitor Usage for Consumption-Based Products in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&language=en_US&type=5) for information about the consumption cards home page.
   - See Salesforce Help: [View Consumption by Type, Org, and Time Period in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_nav_usage_insights.htm&language=en_US&type=5) for information about the consumption card’s detail page.

## View Customer Consumption Cards via Service Orders

If you don’t create a Customers tab in the Partner Order app, you can access a customer’s record via Service Orders.

1. From the App Launcher in your PBO, find and select **Service Orders**.
2. Select a service order, then click the customer ID to go to the customer record.
3. Click **View Consumption Cards**.

**See also**  
Partner Community: [Consumption Based-Ordering Guide](https://partners.salesforce.com/pdx/s/learn/article/coa-ordering-consumption-guide-MC6MC23STEGNFM7FK6PIAXZCHK7M?language=en_US)
