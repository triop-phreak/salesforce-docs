---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94e4f79f1fd4c42efe33a02ee281349b5fec5782b9c04da3b6375ef531ad6c07
title: Google Promotions Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_google_promotions_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_google_promotions_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d91c88b20b78e3344b3bc8848c73207391b4d9b1b4941e122fb09e45b374d37e
description: Learn how to use a Google Promotions Tab code in Marketing Cloud Engagement Content Builder to enhance your email promotions with images, deals, expiration dates, and more.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Google Promotions Tab

Learn how to use a Google Promotions Tab code in Marketing Cloud Engagement Content Builder to enhance your email promotions with images, deals, expiration dates, and more.

Create a code snippet with the sample AMPscript markup and edit the bold areas with your details. If the tab content is the same between emails that use the template, add the code snippet directly under the template `<head>` tag. If the tab content changes between emails that use the template, add a content area directly under the template `<head>` tag, then drag in your code snippet.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_example.png)

Example

```

      %%[
      SET @JSONStart = Concat('<', 'script type="', 'application/ld+json"','>')
      SET @JSONEnd = Concat('<','/','script','>')
      ]%%
      %%=TreatAsContent(@JSONStart)=%%
      [{
      "@context": "https://schema.org/",
      "@type": "Organization",
      "logo": "urlforlogo.png"
      },{
      "@context": "https://schema.org/",
      "@type": "DiscountOffer",
      "description": "20% off",
      "discountCode": "PROMO",
      "availabilityStarts": "2019-01-01T08:00:00-07:00",
      "availabilityEnds": "2019-09-30T23:59:59-07:00"
      },{
      "@context": "https://schema.org/",
      "@type": "PromotionCard",
      "image": "https://urlforimage.png"
      }]
      %%=TreatAsContent(@JSONEnd)=%%
```

See [Google Promotions Tab Get Started](https://developers.google.com/workspace/gmail/promotab/overview) for more information.