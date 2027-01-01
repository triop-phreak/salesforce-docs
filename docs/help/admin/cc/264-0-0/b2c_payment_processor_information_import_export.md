---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cd4956afd25c5402f12877d5ec5368037c0866c8a45ff5324b366a2cd882da2
title: Payment Processor Information Import and Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_payment_processor_information_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_payment_processor_information_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9980e14022095318875faeac327dcfc619dbf5850c13cac2a0f0558a8041fe80
description: Import or export payment processor information (schema file paymentprocessor.xsd) only through site import and export, from Administration, Site Development, Site Import & Export in Business Manager. The Ordering module doesn't handle payment processors, unlike payment methods.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Payment Processor Information Import and Export in B2C Commerce

Import or export payment processor information (schema file `paymentprocessor.xsd`) only through site import and export, from Administration, Site Development, Site Import & Export in Business Manager. The Ordering module doesn't handle payment processors, unlike payment methods.

A payment processor authorizes and settles transactions with a payment provider, such as a credit card gateway or PayPal. Processor import and export moves the processor definitions and their provider preferences, not the storefront payment options that shoppers see. To create or configure processors, see [Manage Payment Processors in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_payment_processors.htm&release=264.0.0&type=5 "Use Business Manager to configure and manage a custom payment processor or use one or more pre-defined processors such as basic credit card, basic gift certificate, Cybersource BML (Bill Me Later), Cybersource Credit, PayPal Credit, PayPal Express, and Verisign credit.").

Payment processors aren't part of the Ordering module, so there's no standalone import or export for them. Processors move only within a full site import or export, from Administration, Site Development, Site Import & Export.

 
| Object Information | Details |
| --- | --- |
| Schema file | paymentprocessor.xsd |
| Granularity | Selected payment processors. |
| Business Manager import and export location | **site** | **Administration** | **Site Development** | **Site Import & Export** |
| Pipelets | N/A |

#### See Also

- [Payment Method Information Import and Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_method_information_import_export.htm&release=264.0.0&type=5 "Import or export payment method information (schema file paymentmethod.xsd) through site import and export, or directly from Merchant Tools, Ordering, Import & Export in Business Manager. The Ordering module handles payment methods but not payment processors.")