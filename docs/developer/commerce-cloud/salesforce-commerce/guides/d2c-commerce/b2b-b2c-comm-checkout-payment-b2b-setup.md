---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a828a05e4496eeea00e0f66e251dd982597cd7e4cc3a20d3325fa62753b119be
title: Set Up Payment Processing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-checkout-payment-b2b-setup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-checkout-payment-b2b-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85a90323208bab0f187b381a8c9815da8b14d1a802ae64ae9511450ee5329687
products:
  - B2B Commerce
---
# Set Up Payment Processing

To collect credit card payment information in your store, create a payment gateway and connect it to your checkout. The adapter you also create to communicate with the gateway depends on whether you implement a server- or client-side payment process.

**note:** Payment processing in the checkout flow is limited to payment authorization. The checkout flow doesn’t collect or store payment information in the provided payment components. Payment authorization occurs prior to order placement to limit the chance of an error occurring before credit card authorization.
