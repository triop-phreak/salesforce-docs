---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d1f412fa792678e8dff84d6ff122693333d7fe2fc71092d5fa53726d2fba909
title: Associate a Stripe Merchant Account with Your B2C Commerce Instance Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_associate_stripe_merchant_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_associate_stripe_merchant_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 076fd7e79e852279294844852411c9833ada2cab875a4f7341bb36496a9780e5
description: To use Salesforce Payments with Stripe, create a Stripe merchant account directly from your B2C Commerce instance. You can also use a Stripe merchant account that’s already associated with a B2C Commerce instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Associate a Stripe Merchant Account with Your B2C Commerce Instance Commerce

To use Salesforce Payments with Stripe, create a Stripe merchant account directly from your B2C Commerce instance. You can also use a Stripe merchant account that’s already associated with a B2C Commerce instance.

Prerequisite:

To turn on Salesforce Payments, contact your Salesforce account executive.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Salesforce Payments**.
2. Click **Add Account**.
3. Click **Stripe** and then click **Next**.
4. (Optional) Create a new merchant account.
    1. Select the country where the account-holding organization resides or where the business is legally established.
    2. Click **Add**.
5. (Optional) Add an existing merchant account.
    
    If you previously created a Stripe merchant account, associate the account with other B2C Commerce instances.
    
    1. Enter your merchant account ID, which you can find on your Stripe account details page.
    2. Click **Next**.
    3. Click **Verify Now**.
        
        A new tab opens on the Stripe site where a test transaction is created.
    4. To verify the account, on the Stripe site, click **Capture**.
    5. Return to Business Manager, and in the Add Merchant Account window, Click **Add**.

#### See Also

- [Remove a Merchant Account from B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_account_association.htm&release=264.0.0&type=5 "Remove a merchant account from your B2C Commerce instance to end the association between them. You can't remove a merchant account that serves as the default for a payment zone until you reassign that default to a different merchant account. After removal, B2C Commerce clears the account from all payment zones.")