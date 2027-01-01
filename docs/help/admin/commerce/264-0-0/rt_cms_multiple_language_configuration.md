---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f3c6b48eea758e675cdf2a3a58fde24db8ec55eb54af15da2d1ca0560f7b72f
title: Multiple Language Configuration on Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_multiple_language_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_multiple_language_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 803971476f059ea96ffd12469a8f3f84785fd1a5c04fcb82e69cdf179f0ede48
description: Point of Sale lets you set up apps in different languages. You can also set up email and print templates, layouts, promotions, reason codes, and tax.
products:
  - Commerce
release: "264"
---
# Multiple Language Configuration on Point of Sale CMS

Point of Sale lets you set up apps in different languages. You can also set up email and print templates, layouts, promotions, reason codes, and tax.

## POS App Configuration

The sections that are supported with the multilanguage feature are pos app configs, email & print templates, layouts, promotions, reason codes, and tax. Products are also supported, however, the multilanguage feature is configured through the feed.

To view a list of POS app configurations that are configured to a specific language:

1. Go to **CMS > Apps > All**.
2. Select the language using the Language dropdown in the upper left of the screen.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Currently, changing the language of a specific app configuration has been disabled.

## Email & Print Templates

To view a list of email & print templates that are configured to a specific language:

1. Go to **CMS > Store Management > Email & Print Templates.**
2. Select the language using the **Language** dropdown.

To change the language of an email & print template:

1. Go to **CMS > Store Management > Email & Print Templates > your template > Edit**.
2. Select the language using the **Language** dropdown.
3. Click **PUBLISH**.

## Layouts

To view a list of layouts that are configured for a specific language:

1. Go to **CMS > Layouts > All Layouts**.
2. Select the language using the **Language** dropdown.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Currently, changing the language of a specific layout has been disabled.

## Promotions

When you create a promotion, it is applicable across all languages within the same region. This means that there's one promotion with a single promo code, but it can have separate names, titles, and descriptions for each language. If you need different promo codes for different regions, create separate promotions for each region.

Always configure the promotion in the default language (also known as the base language) otherwise, you receive an error indicating so. Additionally, the redemption rate will be shared across as the promotion is essentially the same but associated with a different language.

To view a list of promotions that are configured for a specific language:

1. Go to **CMS > Promotions**.
2. Select the language using the **Language** dropdown.

To change the language of a promotion:

1. Go to **CMS > Promotions**.
2. Select a promotion by clicking on the pencil icon to the right of it.
3. Select the language using the **Language** dropdown in the upper left of the screen.
4. Select **PUBLISH NOW** or **Schedule**.

## Reason Codes

To view a list of reason codes that are configured for a specific language:

1. Go to **CMS > Store Management > Reason Codes**.
2. Select the language using the **Language** dropdown.

## Tax

The tax rates behave similarly to the products in which it uses a feed to show the information for a certain locale. For more information, see [Product Feeds for Multiple Languages](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_product_feeds.htm&release=264.0.0&type=5 "Use product feeds in Point of Sale CMS to manage products in multiple languages.").

To view a list of tax rates that are configured to a specific language:

1. Go to **CMS > Store Management > Tax > View Tax Rates**.
2. Select the language using the **Language** dropdown.

To view a list of tax exemptions that are configured to a specific language:

1. Go to **CMS > Store Management > Tax > Tax Exemption Configuration**.
2. Select the language using the **Language** dropdown.