---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59265b56de24c5048305248b472d5d21415ea0e733fba0e0353cbf617ab49bc5
title: Assign Payment Zones to a Merchant Account for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assign_payments_zones_to_a_merchant_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assign_payments_zones_to_a_merchant_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 375c3bcda7843049269b0fdfe146eecaa2b725d33d9cdd9454b354af9e3c557f
description: Assign one or more payment zones to your merchant accounts. The default payment zone, set to all currencies and countries, is assigned to the first merchant account you create. Assign more payment zones to your merchant accounts to further customize which payment methods can be used for which zones.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Payment Zones to a Merchant Account for B2C Commerce

Assign one or more payment zones to your merchant accounts. The default payment zone, set to all currencies and countries, is assigned to the first merchant account you create. Assign more payment zones to your merchant accounts to further customize which payment methods can be used for which zones.

1. To assign a payment zone to a merchant account from the Payment Zone page:
    1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Payment Zones**.
    2. From the actions menu for your payment zone, select **Manage Merchant Accounts**.
    3. Select a payment gateway and a merchant account.
    4. (Optional) Configure PayPal as a secondary payment gateway.
    5. Click **Save**.
2. To assign a payment zone to a merchant account from the Salesforce Payments page:
    1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Salesforce Payments**.
    2. Click the merchant account that you want to assign a payment zone to.
    3. In the Payment Zone section, click **Assign**.
    4. Select at least one payment zone and click **Assign**.
        
        If you don’t have any payment zones, click Create a new payment zone to [Create a Payment Zone for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_payments_zone.htm&release=264.0.0&type=5 "Create a payment zone and assign one or more currencies and countries to it.") and add one to your account.