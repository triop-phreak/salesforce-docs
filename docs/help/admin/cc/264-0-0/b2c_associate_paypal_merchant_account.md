---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaa3b67f31e19694dd887396f3792afea21f9d56fb19d67cca7ae26cddaa680a
title: Associate a PayPal Merchant Account with B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_associate_paypal_merchant_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_associate_paypal_merchant_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0df05a4e7b194cf590c70021e2984e9d31dbe35015839185168e30127543b64
description: To use Salesforce Payments with PayPal, associate your PayPal merchant account with your B2C Commerce instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Associate a PayPal Merchant Account with B2C Commerce

To use Salesforce Payments with PayPal, associate your PayPal merchant account with your B2C Commerce instance.

Prerequisite:

To enable Salesforce Payments, contact your Salesforce account executive.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Site** | **Global Preferences** | **Salesforce Payments**.
2. Click **Add Account**.
3. Click**PayPal** and then click **Next**.
4. Select the type of PayPal merchant account that you want to use.
    
    - PayPal Sandbox: Select to use PayPal in a staging or development instance for testing.
    - PayPal Live: Select to use PayPal in a production instance to transact real funds.
5. Click **Next**.
    
    The PayPal window appears.
6. (Optional) In the PayPal window, add an existing merchant account.
    1. Enter the email address for your existing merchant account.
    2. Select the country or region for your account and click **Next**.
    3. Enter your password.
    4. Click **Agree and Consent**.
    5. Click **Return to Test Store**.
        
        Youʼre returned to the Business Manager account detail page where you can confirm that the account has been created.
7. (Optional) In the PayPal window, create a merchant account.
    1. Enter an email address for your new merchant account.
    2. Select the country or region for your account and click **Next**.
    3. Enter your first name, last name, a password, and a phone number.
    4. Review the PayPal consent forms. To give Salesforce Payments consent to perform the operations listed in the forms on your company’s behalf, accept the forms.
    5. Click **Agree and Create Account**.
    6. Click **Return to Test Store**.
        
        Youʼre returned to the Business Manager account detail page where you can confirm that the account has been created.

#### See Also

- [Remove a Merchant Account from B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_remove_account_association.htm&release=264.0.0&type=5 "Remove a merchant account from your B2C Commerce instance to end the association between them. You can't remove a merchant account that serves as the default for a payment zone until you reassign that default to a different merchant account. After removal, B2C Commerce clears the account from all payment zones.")