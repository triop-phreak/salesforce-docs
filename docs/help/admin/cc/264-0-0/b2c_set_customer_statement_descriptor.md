---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c6c4f999719b9dbea810c18a76c931cf663b8733db7f07e1fa849d9465ac22c
title: Set the Customer Statement Descriptor for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_customer_statement_descriptor.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_customer_statement_descriptor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7183f5aa39ac4ac397ef52476319ae14a2311fb133d4ca39f1899cc2efa59289
description: Customize the description that appears on a customer’s statement to identify the source of the charge, using a different description for each site in your realm. When shoppers recognize the charge, they’re less likely to file disputes or request chargebacks.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set the Customer Statement Descriptor for B2C Commerce

Customize the description that appears on a customer’s statement to identify the source of the charge, using a different description for each site in your realm. When shoppers recognize the charge, they’re less likely to file disputes or request chargebacks.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Commerce Apps** | **App Catalog**.
2. In the Installed Apps section, for Salesforce Payments, click **Manage**.
3. In the Advanced Settings card, enter a customer statement descriptor.
    
    Enter a short description to identify your site on bank and credit card statements. For example, www.yoursitename. For Stripe accounts, the description appears on the customer’s statement alongside the charge. Meet these requirements:
    
    - Contains 5–22 characters
    - Includes at least one letter (only Latin characters)
    - Doesn’t include the special characters < > \\ ' " \*
    - Reflects your business name
    - Contains more than a single common term, or a common website URL that clearly and accurately describes the transaction on a customer’s statement
4. Save your changes.
    
    ![Enter a customer statement descriptor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_customer_statement_descriptor.png)

#### See Also

- [Set the Payments Instance Status for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_instance_status.htm&release=264.0.0&type=5 "Choose whether your B2C Commerce instance processes test or live payments.")
- [Set the Payment Capture Timing for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_capture_timing.htm&release=264.0.0&type=5 "Choose when to capture and disburse a payment from the payment issuer to the merchant acquirer for your B2C storefront.")
- [Set the Saved Payment Credentials for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_card_credential_storage.htm&release=264.0.0&type=5 "Choose how Salesforce Payments uses stored credit card credentials.")
- [Statement Descriptor Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_statement_descriptor_settings.htm&release=264.0.0&type=5 "A statement descriptor provides banks and credit card networks with a description of the credit card transaction charge. Salesforce Payments adds the description to the shopper’s bank or card statement to identify the source of the charge. When shoppers know the origin of a charge, it reduces payment disputes and chargeback requests. Salesforce Payments supports three statement descriptor settings.")