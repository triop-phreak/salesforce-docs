---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 095853d97ec793fea3aa6692e3b5ec4736c9a65e752f5111678b6792aed61b7f
title: Set the Payments Instance Status for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_instance_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_instance_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 318c2cf4529cd8b641cd0501ac26ec6e521d720a1357e2c56ec13fb4e332e759
description: Choose whether your B2C Commerce instance processes test or live payments.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set the Payments Instance Status for B2C Commerce

Choose whether your B2C Commerce instance processes test or live payments.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Commerce Apps** | **App Catalog**.
2. In the Installed Apps section, for Salesforce Payments, click **Manage**.
3. In the Advanced Settings card, for Instance Status, click **Change**.
    
    ![Change the instance status between test and live mode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_instance_status.png)
4. Select the instance status.
    
    - **Test**–Use in development or sandbox instances to verify that Salesforce Payments works as expected after you modify your payment configurations or add a payment type. No real charges occur in test mode.
    - **Live**–Use in production instances to process transactions. Real charges occur in live mode.
5. Save your changes.

#### See Also

- [Set the Payment Capture Timing for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_capture_timing.htm&release=264.0.0&type=5 "Choose when to capture and disburse a payment from the payment issuer to the merchant acquirer for your B2C storefront.")
- [Set the Saved Payment Credentials for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_credential_storage.htm&release=264.0.0&type=5 "Choose how Salesforce Payments uses stored credit card credentials.")
- [Set the Customer Statement Descriptor for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_customer_statement_descriptor.htm&release=264.0.0&type=5 "Customize the description that appears on a customer’s statement to identify the source of the charge, using a different description for each site in your realm. When shoppers recognize the charge, they’re less likely to file disputes or request chargebacks.")