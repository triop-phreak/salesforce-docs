---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b14eb5e450ad5354dae88b414e08ffdc07ca812e4050a246f32e798620621b87
title: Set Permissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/customer-service-center/b2c-setting-permissions-for-csc.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-setting-permissions-for-csc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e5368014c7b1d60fe2fc32dde19ecffed9ace73d905e1a1797ee320284c4487
products:
  - B2C Commerce
---
# Set Permissions

## Set Permissions to Create an Order

An agent can create an order in Customer Service Center. The agent needs the necessary permissions.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Organization** > **Roles** > **Permissions** role.
2.  Click **Business Manager**.
3.  Select your site.
4.  Set the following permissions:

    - Orders
    - Customer Service Center

5.  Click **Functional Permissions**.
6.  Select your site.
7.  Enable the following permissions:

    - Adjust_Item_Price
    - Adjust_Shipping_Price
    - Adjust_Order_Price
    - Delete_Order_Note
    - Create_Order_On_Behalf_Of
    - Search_Orders

8.  Click **Locale Permissions**.
9.  Check locales to enable them, uncheck to disable them for this role.
10. Click **Apply**.

## Set Permissions to 'Browse On Behalf Of' in the Storefront

Assign 'Browse On Behalf Of' permission so your agent can use the Storefront to create an order on behalf of the customer.

1.  Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration** > **Organization** > **Roles & Permissions** > \*\*\*\* role.

2.  Click **Business Manager Modules**.

3.  Select your site.

4.  Enable the following permissions:

    - Orders
    - Customer Service Center

5.  Click **Functional Permissions**.

6.  Select your site.

7.  Enable the Login_On_Behalf permission.

8.  Click the **Locale Permissions** tab.

9.  Check locales to enable them, uncheck to disable them for this role.

10. Click **Apply**.
