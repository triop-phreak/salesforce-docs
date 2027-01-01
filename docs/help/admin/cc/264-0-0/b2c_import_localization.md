---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7dc8533db0fcdcf1821b1f31260495b8f7777a22cc5dff6d0931b858f3d3ef5
title: Import Localization in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_localization.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_localization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b67a7c3caf7231849ce5332f5b15280a5b46e14c279fb88b2b0fe7e311751987
description: Across all B2C Commerce import feeds, B2C Commerce processes xml:lang attributes for all localizable elements the same way.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Localization in B2C Commerce

Across all B2C Commerce import feeds, B2C Commerce processes `xml:lang` attributes for all localizable elements the same way.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Set the `xml:lang` attribute to a locale that exists on the instance. The locale can be the default locale, and it can be active or inactive. If the `xml:lang` attribute specifies a locale that doesn’t exist on the instance, the import skips the element. The import also logs a data error in the import log.

#### See Also

- [Site-Specific Product Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_product_attributes.htm&language=en_US)