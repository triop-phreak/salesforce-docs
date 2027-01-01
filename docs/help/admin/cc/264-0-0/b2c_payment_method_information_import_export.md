---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb6c9fa1e899a4795a5f29cdb4262033aeacc46a0597ce7408c647cf91aa7fef
title: Payment Method Information Import and Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_payment_method_information_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_payment_method_information_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36d736acff57574bc79bd43e79f36668835f743f2eec2c09fa0acd464da17f75
description: Import or export payment method information (schema file paymentmethod.xsd) through site import and export, or directly from Merchant Tools, Ordering, Import & Export in Business Manager. The Ordering module handles payment methods but not payment processors.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Payment Method Information Import and Export in B2C Commerce

Import or export payment method information (schema file `paymentmethod.xsd`) through site import and export, or directly from Merchant Tools, Ordering, Import & Export in Business Manager. The Ordering module handles payment methods but not payment processors.

A payment method is a storefront payment option that shoppers select at checkout, such as credit card or gift certificate. Each method relies on a payment processor to authorize the transaction. Method import and export moves the method definitions and their customer-group, billing-country, and amount restrictions. To create or configure methods, see [Manage Payment Methods in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_payment_methods.htm&release=264.0.0&type=5 "Use Business Manager to create and manage your payment methods, which rely on the payment processors you have already created.").

Payment methods belong to the Ordering module, so you can import or export them on their own from Merchant Tools, Ordering, Import & Export. They also move as part of a full site import or export.

 
| Object Information | Details |
| --- | --- |
| Schema file | paymentmethod.xsd |
| Granularity | Selected payment methods. |
| Business Manager import and export location | **site** | **Merchant Tools** | **Ordering** | **Import & Export** |
| Pipelets | N/A |

#### See Also

- [Payment Processor Information Import and Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_payment_processor_information_import_export.htm&release=264.0.0&type=5 "Import or export payment processor information (schema file paymentprocessor.xsd) only through site import and export, from Administration, Site Development, Site Import & Export in Business Manager. The Ordering module doesn't handle payment processors, unlike payment methods.")