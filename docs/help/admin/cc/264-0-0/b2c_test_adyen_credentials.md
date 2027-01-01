---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f6dffbc74fc7c85177ec995e1168dd838ca7b1a3c9fa8d425b7b9fae8da0ee3
title: Test Your Adyen Merchant Account Credentials for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_test_adyen_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_test_adyen_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7868196f033a547826de1aa33a1a36750d04f044de1bfb9ad65810a94e287512
description: Validate your payment gateway credentials for your Adyen merchant account.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Test Your Adyen Merchant Account Credentials for B2C Commerce

Validate your payment gateway credentials for your Adyen merchant account.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Salesforce Payments**.
2. Click into the Adyen merchant account that you want to test.
3. Select **Credentials**.
4. Enter the Client Key and the API Key.
    
    Find your payment gateway credentials in your providerʼs dashboard. To maintain a secure connection between B2C Commerce and your Adyen payment gateway, regularly update your API key.
5. To validate that your credentials are correct, click **Test Gateway Connection**.