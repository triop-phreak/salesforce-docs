---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcb753a39e5ea8edd37fda3d2408bb6a9717d321049ac58c840a15e79adeec9f
title: Statement Descriptor Settings for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_statement_descriptor_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_statement_descriptor_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a45676c993412bf5dc0e276903485d7cc82cb2d38e8a41dc116d1c5ced04970
description: A statement descriptor provides banks and credit card networks with a description of the credit card transaction charge. Salesforce Payments adds the description to the shopper’s bank or card statement to identify the source of the charge. When shoppers know the origin of a charge, it reduces payment disputes and chargeback requests. Salesforce Payments supports three statement descriptor settings.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Statement Descriptor Settings for B2C Commerce

A statement descriptor provides banks and credit card networks with a description of the credit card transaction charge. Salesforce Payments adds the description to the shopper’s bank or card statement to identify the source of the charge. When shoppers know the origin of a charge, it reduces payment disputes and chargeback requests. Salesforce Payments supports three statement descriptor settings.

## Stripe Shortened Descriptor

Your Salesforce Payments Stripe account supports using the Stripe shortened descriptor. You enter a value for the shortened descriptor on your Stripe dashboard. Commerce Payments uses the shortened descriptor as the statement\_descriptor value in the Stripe Payment Intents API. When a shopper completes a credit card transaction, Commerce Payments passes the statement descriptor value to the shopper’s bank or card network. With this method, you can’t have site-specific descriptors for sites in your realm that use the same Stripe merchant account ID.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Some applications of Stripe use the Stripe shortened (prefix) value and the dynamic (suffix) value to generate dynamic statement descriptors. Salesforce Payments doesn’t support the Stripe dynamic (suffix) value as a site level descriptor.

## Site-Specific Descriptor

Use a site-specific customer statement descriptor to identify the site where a charge originated. In Business Manager, you can set a different descriptor for each site across your realm. The Business Manager descriptor overrides the Stripe statement\_descriptor value. The site-specific descriptor value is used in the Stripe Payment Intents API and is passed to the shopper’s bank or card network.

## Per Transaction Descriptor

Use the Script API to set the statement descriptor for per payment applications, for example, if you want to add more detail to the description. The statement descriptor value set in the Script API overrides the descriptor value set in the Stripe dashboard and Business Manager.

- **[Set the Customer Statement Descriptor for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_customer_statement_descriptor.htm&release=264.0.0&type=5)**  
    Customize the description that appears on a customer’s statement to identify the source of the charge, using a different description for each site in your realm. When shoppers recognize the charge, they’re less likely to file disputes or request chargebacks.