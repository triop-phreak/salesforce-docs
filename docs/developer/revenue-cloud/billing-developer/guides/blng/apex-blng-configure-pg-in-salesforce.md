---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9ae58018d10edb6344559e2284f57fc00a4b2ba252339cae37402f265a8f94e
title: Configure Payment Gateways in Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-configure-pg-in-salesforce.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-configure-pg-in-salesforce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e92101f1dae327ae8c14c9d9db48cc7f700e896b37e284ac0d43fe209965142e
products:
  - Salesforce Billing
---

# Configure Payment Gateways in Salesforce

Install a payment gateway package and configure your payment gateway entities to communicate with your payment gateway provider.

**important:** If a custom payment gateway doesn’t send the paymentGatewayToken, Salesforce Billing payment gateway API submits an extra tokenization call, which creates a new payment method.

1.  Install your payment gateway package.

    Salesforce Billing provides payment gateway packages for AuthorizeDotNet, Cybersource, Payeezy, and PayFlowPro. You can also use packages for other gateways.

2.  In Salesforce Billing, create a payment gateway record and set its Gateway Type field to your payment gateway. If your gateway name doesn’t appear as a Gateway Type value, add it to the picklist.

3.  Review the merchant credential fields on your payment gateway and enter the necessary merchant information.

    Your payment gateway record requires merchant credential fields. It sends the values of these fields as API to the payment gateway. Each payment gateway package installs different fields based on the needs of the payment gateway provider. For more information, review [Merchant Credential Fields](https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-merchant-credential-fields.md).

4.  Check the payment gateway’s Active field.

5.  Check the payment gateway’s Default field.

    The payment gateway’s Default checkbox indicates that Salesforce Billing uses the gateway’s merchant credentials if an ACH or credit card payment transaction doesn’t provide stored credentials. Otherwise, the transaction fails. A payment gateway’s Active and Default fields must be selected for the gateway entity to pass its information to the payment gateway provider.


