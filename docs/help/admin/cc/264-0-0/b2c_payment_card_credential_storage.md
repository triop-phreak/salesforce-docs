---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f024de52db78e666e38ccdb43e845d568ecf74dda9da66b282a3c60416efbc06
title: Set the Saved Payment Credentials for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_payment_card_credential_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_credential_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f92c9ac208dbdd781c99c4f467adb82d8a34bbd43bd549439faeaf81a5a5876
description: Choose how Salesforce Payments uses stored credit card credentials.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set the Saved Payment Credentials for B2C Commerce

Choose how Salesforce Payments uses stored credit card credentials.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Commerce Apps** | **App Catalog**.
2. In the Installed Apps section, for Salesforce Payments, click **Manage**.
3. In the Advanced Settings card, for Saved Payment Credentials, click **Change**.
    
    ![Change whether stored credit card credentials are used off-session or on-session.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_payment_credentials.png)
4. Select the save payment credentials.
    
    - **Save for future off-session use**–During checkout, Salesforce Payments saves the shopper’s credit card credentials, and the credentials can be reauthorized for off-session use. For example, use the off-session setting and standard APIs to authorize recurring subscription payments or reauthorize payment when order fulfillment is delayed.
    - **Save for future on-session use**–During checkout, Salesforce Payments saves and uses the shopper’s credit card for only the current checkout session.
5. Save your changes.

#### See Also

- [Set the Payments Instance Status for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_instance_status.htm&release=264.0.0&type=5 "Choose whether your B2C Commerce instance processes test or live payments.")
- [Set the Payment Capture Timing for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_capture_timing.htm&release=264.0.0&type=5 "Choose when to capture and disburse a payment from the payment issuer to the merchant acquirer for your B2C storefront.")
- [Set the Customer Statement Descriptor for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_customer_statement_descriptor.htm&release=264.0.0&type=5 "Customize the description that appears on a customer’s statement to identify the source of the charge, using a different description for each site in your realm. When shoppers recognize the charge, they’re less likely to file disputes or request chargebacks.")