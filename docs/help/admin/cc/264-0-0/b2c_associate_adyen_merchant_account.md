---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53d29803b64d820f021cc7ad4c4c5edd253b50432a690fd2e26786045a5c19bd
title: Associate an Adyen Merchant Account with B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_associate_adyen_merchant_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_associate_adyen_merchant_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0cb401fa48d7766ddf639f698c509048c84b3b557d17060f65b2db83612a273
description: To use Salesforce Payments with Adyen, associate your existing Adyen merchant account with your B2C Commerce instance. If you don’t have an Adyen merchant account, obtain one from Adyen first. You can't create an Adyen merchant account through Salesforce Payments.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Associate an Adyen Merchant Account with B2C Commerce

To use Salesforce Payments with Adyen, associate your existing Adyen merchant account with your B2C Commerce instance. If you don’t have an Adyen merchant account, obtain one from Adyen first. You can't create an Adyen merchant account through Salesforce Payments.

Prerequisites:

- To turn on Salesforce Payments and Salesforce Payments — Adyen, contact your Salesforce account executive.
- In your Adyen account, enter an allowed origin. An allowed origin is required for client-side authentication.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Salesforce Payments**.
2. Click **Add Account**.
3. Click **Adyen** and then click **Next**.
4. In the Add Merchant Account window, enter your payment gateway credentials.
    
    Find the information in your providerʼs dashboard.
    
    1. Select the region, which is the live endpoint that matches your client-side environment.
    2. Select the country where the account-holding organization resides or where the business is legally established.
    3. For Connection Type, select whether this is a test or live account.
    4. Enter your merchant account ID, which you can find on your Adyen account details page.
    5. Enter your client key and API key.
    6. Click **Save**.

#### See Also

- [Remove a Merchant Account from B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_account_association.htm&release=264.0.0&type=5 "Remove a merchant account from your B2C Commerce instance to end the association between them. You can't remove a merchant account that serves as the default for a payment zone until you reassign that default to a different merchant account. After removal, B2C Commerce clears the account from all payment zones.")