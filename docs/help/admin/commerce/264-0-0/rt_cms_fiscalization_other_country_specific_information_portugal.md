---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e5e29c2253d66f986e2f21154f22746f09042717742b1ab29c2118a4536f77d
title: Other Country-Specific Information - Portugal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_other_country_specific_information_portugal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_other_country_specific_information_portugal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afcb436f9330443539d0f4cdc07512dbce8665a66dc338fd629b1411d6a6137a
description: To comply with Portugal's VAT requirements, merchants accepting gift cards must include a line item with 0% VAT in their VAT file in Point of Sale.
products:
  - Commerce
release: "264"
---
# Other Country-Specific Information - Portugal

To comply with Portugal's VAT requirements, merchants accepting gift cards must include a line item with 0% VAT in their VAT file in Point of Sale.

In Portugal, if a merchant accepts gift cards as a form of payment, the VAT file must include a line item with 0% VAT. In the tax name column, use 'Exempt-GC,' and in the tax description, use 'M99-Não sujeito; não tributado (Ou similar).' For further details, please consult the sample VAT file attached at the end of this article.

## Not in Scope in Portugal

- Exchanges
- eReceipts for Portugal

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example file: [Portugal VAT File](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/SamplePortugalVATfilewith0percentagetaxline.csv)