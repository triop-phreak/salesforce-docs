---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26ca39022586973e0fb26eb04653abd7b80856dc44a22966300b9ff3b2099e76
title: Test a PayPal Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_test_a_paypal_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_test_a_paypal_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f23357e0f17f49bfd37e93f37dfcf972859711f47c55ee9f6220762a61747b
description: After you integrate a PayPal merchant account with Salesforce Payments and add the PayPal merchant account to your B2C Commerce site, test your configuration in a sandbox.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Test a PayPal Configuration

After you integrate a PayPal merchant account with Salesforce Payments and add the PayPal merchant account to your B2C Commerce site, test your configuration in a sandbox.

Before you test your PayPal account, set up your PayPal account for testing.

1. Test the PayPal Buy Now option.
    1. Launch the storefront instance you want to test.
    2. Select a product for purchase, and confirm that the PayPal Buy Now option is active.
    3. Click **PayPal Buy Now**.
    4. Log in to the PayPal buyer account that you set up for testing.
    5. Select the payment method that you set up for testing.
    6. Confirm that the purchase total is correct, and complete the PayPal transaction.
    7. In the Checkout window, confirm that PayPal and the correct PayPal account is listed as the payment method. Click **Place Order**.
    8. In the Order Confirmation page, confirm the products and totals are correct and that PayPal and the correct account is listed as the payment method.
2. Test PayPal with the Multistep checkout option.
    1. Launch the storefront instance that you want to test.
    2. Add a product to the shopping cart.
    3. Click **Checkout**.
    4. In the Checkout window, click **Next: Payment**.
    5. Complete the checkout fields, select PayPal as the payment method, and then complete the transaction.
    6. In the Order Confirmation page, confirm the products and totals are correct and that PayPal and the correct PayPal account are listed as the payment method.
3. For each PayPal payment type, verify that the PayPal buyer account recorded the transaction.
    1. Log in to the PayPal buyer account that you set up for testing.
    2. Confirm that the test transactions are listed and that the totals are correct.