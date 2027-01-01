---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 136c37342a0222976ec3fa677bba275b7bb752d431df8e6778fbc00de08ed57e
title: SiteGenesis CSS Modifications for Salesforce Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sitegenesis_css_modifications_for_salesforce_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sitegenesis_css_modifications_for_salesforce_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfd2f84f8f0d38d9f9d0a781bf2f98d268b2d9973ce80487f5ce8939ae56c8c0
description: CSS styling is a critical element of B2C Commerce SiteGenesis page layout, and definitions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SiteGenesis CSS Modifications for Salesforce Payments

CSS styling is a critical element of B2C Commerce SiteGenesis page layout, and definitions.

Form Modifications

- `shippingaddress.xml`
- Skin multi-step checkout to have the same border color as SiteGenesis
- Skin the multi-step checkout error element that shows for example, card declined
- Fix the PayPal button z-index issue
- Set express checkout button widths in mini cart
- Change to horizontal button layout for express checkout in product pages

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note SiteGenesis supports styling site components with basic CSS. If your site uses a custom user experience and branding, simple CSS doesn't always support a custom experience. The CSS modifications represented in these samples show only simple style changes.