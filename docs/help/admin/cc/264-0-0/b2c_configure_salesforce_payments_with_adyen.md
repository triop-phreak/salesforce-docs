---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63545a544a6f6b3537843b1a2af46d3d637df5d381aa3cdfb0828d8c20b89a1b
title: Configure Salesforce Payments with Adyen for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_salesforce_payments_with_adyen.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_salesforce_payments_with_adyen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642b33abd40d9e06c660db50d3bc85fcc12286c0210a9b67e24cffb92ac4fc85
description: Integrate your existing Adyen merchant accounts into Salesforce Payments in any B2C Commerce sandbox, staging, development, or production instance. Connect any B2C Commerce instance to a test or live Adyen merchant account.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Salesforce Payments with Adyen for B2C Commerce

Integrate your existing Adyen merchant accounts into Salesforce Payments in any B2C Commerce sandbox, staging, development, or production instance. Connect any B2C Commerce instance to a test or live Adyen merchant account.

Adyen test and live merchant accounts use different infrastructures. You can’t switch between test and live merchant accounts. To use both test and live Adyen merchant accounts in a B2C Commerce instance, configure each merchant account and its respective API credentials separately in Business Manager.

Salesforce recommends first creating a test merchant account in your staging instance. You can then replicate the merchant account to your development and production instances. After you replicate your merchant account across instances, choose whether an instance uses a test or live merchant account. Perform test transactions on your staging and development instances and real transactions on your production instance.

Regardless of whether you create a merchant account in your instance or whether you replicate your merchant account across instances, set the API key. To maintain security, the API key isn’t replicated.

- **[Associate an Adyen Merchant Account with B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_associate_adyen_merchant_account.htm&release=264.0.0&type=5)**  
    To use Salesforce Payments with Adyen, associate your existing Adyen merchant account with your B2C Commerce instance. If you don’t have an Adyen merchant account, obtain one from Adyen first. You can't create an Adyen merchant account through Salesforce Payments.
- **[Test Your Adyen Merchant Account Credentials for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_test_adyen_credentials.htm&release=264.0.0&type=5)**  
    Validate your payment gateway credentials for your Adyen merchant account.