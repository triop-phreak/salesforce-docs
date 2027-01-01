---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53d6716e9e603185e0bf8697f74197ec9cabd68c7d20991b302245b7ec21c9a7
title: Localize Product Tax Classes with the Localized Tax Class ID Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_w7552781_locale_tax_attribute_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_w7552781_locale_tax_attribute_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad097d60fa339447abe3e1564dd88a80abbd007b70f41ab730b1416d073ed71e
description: If you operate one site across multiple regions, you can use the localizedTaxClassId to define different tax class Ids for the same product in different locales. The new attribute eliminates the need to map a different tax rate for each product that requires a specific tax handling.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Localize Product Tax Classes with the Localized Tax Class ID Attribute

If you operate one site across multiple regions, you can use the localizedTaxClassId to define different tax class Ids for the same product in different locales. The new attribute eliminates the need to map a different tax rate for each product that requires a specific tax handling.

How: The attribute is a global product preference. To change your system preference to use the localizedTaxClassId, in Business Manager, select **Administration** | **Global Preferences** | **Products**. Check Localized Tax Class for Product. The taxClassId is the default for SFRA and SiteGenesis sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note The taxClassId attribute is not changed or deprecated. You can provide values for both attributes, but only the active attribute is used.