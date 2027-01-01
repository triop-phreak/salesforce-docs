---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dbdbeeefb5c05a36c967b06406422e8880adb5a17e39c6a7e95ef33019801cc
title: Support for Einstein Complete the Set Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/sfra_rn_release5_0_complete_the_set_recommender_pd.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.sfra_rn_release5_0_complete_the_set_recommender_pd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 000f80a023d8683251e5efdb88a858a9f4ce4d7c0e605e9903dac371aead4c0d
description: SFRA provides a new template that works with Commerce Cloud Einstein’s Complete the Set recommender. With this template, you can easily control the display of recommended products on the Product Detail Page.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Support for Einstein Complete the Set Recommender

SFRA provides a new template that works with Commerce Cloud Einstein’s Complete the Set recommender. With this template, you can easily control the display of recommended products on the Product Detail Page.

**Why:** In 20.2, Commerce Cloud Einstein released a new recommender, Complete the Set. This recommender enables merchants to show complementary products on their sites.

To configure the recommender, the merchant uses the [Einstein Configurator.](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/Einstein/EinsteinConfigurator.html)

To support this recommender, SFRA provides a new default template, [completeTheSet.isml (requires login).](https://github.com/SalesforceCommerceCloud/storefront-reference-architecture/tree/master/cartridges/app_storefront_base/cartridge/templates/default/slots/recommendation/completeTheSet.isml) This template controls a content slot on the Product Detail Page, allowing the page to display the complementary products returned by the Complete the Set recommender.

**How:** To define the content slot configuration, in Business Manager, select **site** | **Merchant Tools** | **Online Marketing** | **Content Slots**. However, before you can define the content slot configuration, first configure the Complete the Set recommender using the Einstein Configurator. For more information, see [Einstein Recommendations](https://documentation.b2c.commercecloud.salesforce.com/DOC1/topic/com.demandware.dochelp/Einstein/EinsteinSiteRecommendations.html).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note The Complete the Set feature is not intended to replace existing view-to-view product affinity recommenders.