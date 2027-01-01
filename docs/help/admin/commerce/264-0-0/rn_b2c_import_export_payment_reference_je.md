---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47088e831a5d3177ec2866455e91ce954d73ec298d26e80d99daa4ecdfd43c0b
title: Use Customer Import and Export for Salesforce Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_import_export_payment_reference_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_import_export_payment_reference_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e35e8bfce8f459fb8307f8784d076a67f658b0c560970ddc514ebdf151c5638
description: The Customer object (customer.xsd) now supports import and export of site-specific data about payment customers. The customer data tells the system where to find the payment data. It doesn’t include actual customer payment data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Use Customer Import and Export for Salesforce Payments

The Customer object (customer.xsd) now supports import and export of site-specific data about payment customers. The customer data tells the system where to find the payment data. It doesn’t include actual customer payment data.

How: The Customer object export includes a PaymentsCustomer complex type that maps theses elements:

- Account ID–The Stripe merchant account ID
- Live–Indicates whether the account is live or a sandbox
- Customer ID–The Stripe customer ID
- Creation Date–The record creation date

The customer import handles the PaymentsCustomer mappings based on the standard import modes.

#### See Also

- [Compatibility Mode Changes](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/content/b2c_commerce/topics/import_export/b2c_import_modes.html)