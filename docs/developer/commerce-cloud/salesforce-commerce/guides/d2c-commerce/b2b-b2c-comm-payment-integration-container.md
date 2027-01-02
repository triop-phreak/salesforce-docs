---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a87ec3a4cfee82c647d6ecc8e1d8310ae3f8567dde6cd4c304041105813733f
title: Payment Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-payment-integration-container.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-payment-integration-container.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3a8e3907c24090420ac81f73c339f5aa58e188ef249efdb396550a77c884702
products:
  - B2B Commerce
---
# Payment Integration

The Commerce app payment architecture combines checkout APIs, the Payment Gateway, and an integrated payment package for B2B and B2C stores. Choose from a variety of Payment Gateway integration options and payment components. Commerce B2B payment integration does not yet support multiple payment methods or sale transactions.

Payment Integration for checkout is built on the foundation of the Commerce payment framework in Salesforce that is also used by other products in the Salesforce portfolio such as Revenue Cloud and Order Management. The Commerce payment framework allows you to author an Apex class that acts as an Payment Adapter between Salesforce and the payment gateway. Secure and PCI compliant, the framework handles the creation of payment specific records in the Salesforce system, logging calls to the gateway for auditing, and idempotency.

**note:** In the Winter ‘24 release, we introduced Commerce extensions for pricing, inventory, shipping, taxes, and other services. While the checkout integrations framework is still supported, we recommend extensions over integrations because they offer more targeted customizations for your B2B or B2C store. Plus, they’re available for more Commerce domains. See [Get Started With Salesforce Commerce Extensions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/extensions.html).
