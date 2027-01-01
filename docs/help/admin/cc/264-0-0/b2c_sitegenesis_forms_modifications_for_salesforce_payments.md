---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f915ab48f9bd0177abdc20c931efb306f9e57a76f89cef6e8c5f65f37e4b991
title: SiteGenesis Forms Modifications for Salesforce Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sitegenesis_forms_modifications_for_salesforce_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sitegenesis_forms_modifications_for_salesforce_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32127160c8a85c494d4cc9deb7b3e7aedc238c4de1809854b765f5f4fac4c4f9
description: Forms can persist form data during a session and store it in system objects or custom objects. Localize the shippingaddress.xml forms to support PayPal on B2C Commerce SiteGenesis.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SiteGenesis Forms Modifications for Salesforce Payments

Forms can persist form data during a session and store it in system objects or custom objects. Localize the shippingaddress.xml forms to support PayPal on B2C Commerce SiteGenesis.

Form Modifications

- `shippingaddress.xml`
    - Change the value of the United States option in the country picklist from “us” to “US”
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note PayPal rejects lowercase country codes. The platform includes shopper shipping address information in the PayPal order as-is. To support SiteGenesisGlobal in other locales, you update the forms for those locales.