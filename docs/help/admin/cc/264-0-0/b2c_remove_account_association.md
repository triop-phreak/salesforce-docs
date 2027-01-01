---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28583f72e818b539b427f6ae5491db308a4a5b89677b5dfbbb31230ce9b2ea5a
title: Remove a Merchant Account from B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_remove_account_association.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_remove_account_association.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b7e8aebb948bfc9d2f5be267c67e2cbf5d1261376a815243c629e7cfd7a618
description: Remove a merchant account from your B2C Commerce instance to end the association between them. You can't remove a merchant account that serves as the default for a payment zone until you reassign that default to a different merchant account. After removal, B2C Commerce clears the account from all payment zones.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Remove a Merchant Account from B2C Commerce

Remove a merchant account from your B2C Commerce instance to end the association between them. You can't remove a merchant account that serves as the default for a payment zone until you reassign that default to a different merchant account. After removal, B2C Commerce clears the account from all payment zones.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Salesforce Payments**.
2. Locate the merchant account that you want to remove.
3. From the actions menu, click **Remove**.

#### See Also

- [Associate an Adyen Merchant Account with B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_associate_adyen_merchant_account.htm&release=264.0.0&type=5 "To use Salesforce Payments with Adyen, associate your existing Adyen merchant account with your B2C Commerce instance. If you don’t have an Adyen merchant account, obtain one from Adyen first. You can't create an Adyen merchant account through Salesforce Payments.")
- [Associate a Stripe Merchant Account with Your B2C Commerce Instance Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_associate_stripe_merchant_account.htm&release=264.0.0&type=5 "To use Salesforce Payments with Stripe, create a Stripe merchant account directly from your B2C Commerce instance. You can also use a Stripe merchant account that’s already associated with a B2C Commerce instance.")
- [Associate a PayPal Merchant Account with B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_associate_paypal_merchant_account.htm&release=264.0.0&type=5 "To use Salesforce Payments with PayPal, associate your PayPal merchant account with your B2C Commerce instance.")