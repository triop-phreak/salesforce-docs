---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53767de814fd54008ca33e33ace57d3ca9ead546def3774839db7c7df95fba19
title: Configure the User Interface for a Payment Processor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_payment_processor_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_payment_processor_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b19e2caf63ef3ab88b4d9a3157cea06f1d286985bf5f336550c8ec66e0244c0
description: Use B2C Commerce Business Manager to create a payment processor so customers can buy products using that processor.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure the User Interface for a Payment Processor

Use B2C Commerce Business Manager to create a payment processor so customers can buy products using that processor.

The Business Manager user interface doesn't automatically show data associated with a new payment processor. To show associated data, create an Internet Store Markup Language (ISML) in a custom cartridge.

1. Create an ISML file containing the data that you want to show on the Order page.
2. Name the ISML file PaymentInstrumentInfo\_.{payment\_processor\_id}.
    
    The {payment\_processor\_id} is the ID of your payment processor under ordering.
3. Create a cartridge for your payment processor.
4. Save the ISML file in cartridge/template/default/order.
5. Customize the ISML file per your requirement.
6. In your local files, navigate to your ecommerce instance and copy your cartridge in appserverinstance/shareddata/cartridges/version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The custom attributes of the system objects order payment instrument and order payment transaction appear by default in Business Manager.