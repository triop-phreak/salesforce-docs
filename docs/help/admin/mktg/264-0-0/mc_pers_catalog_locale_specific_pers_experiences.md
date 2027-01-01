---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f292cb650f7a4c593f1a98d4616b6d0c663cdcaf4befde6eca35ef16914fc39b
title: Providing Locale-Specific Personalized Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_locale_specific_pers_experiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_locale_specific_pers_experiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c03e3b8b0a46647dfbebeb8d5d189f555e8e92d2047d717c00be11053dd75e
description: You can deliver locale-specific personalized experiences using webSDK, triggered email through Marketing Cloud Engagement, or headless APIs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Providing Locale-Specific Personalized Experiences

You can deliver locale-specific personalized experiences using webSDK, triggered email through Marketing Cloud Engagement, or headless APIs.

How Personalization serves locale-specific experiences depends on a number of factors.

- The localized experience presented to a consumer is based on the consumer’s locale. The locale is defined on the inbound event through the webSDK or Event API. You must enable catalog localization and ensure that inbound events include the appropriate locale value.
- To qualify a catalog item for a catalog-triggered campaign when localization is enabled, make sure the item has information for the primary locale.
- If an incoming event doesn't include a locale value, Personalization uses the last locale value stored in the consumer’s profile.
- If a consumer’s profile doesn’t include a locale value, Personalization uses the dataset’s default locale.
- Open Time Email supports personalizations only for the default locale. It doesn’t return content based on a consumer’s locale.
- You can’t set a consumer’s locale using Mobile SDK. When making personalization decisions:
    
    - If the consumer doesn’t have a locale value, Personalization makes decisions using the locale of the default dataset.
    - If the consumer has a locale value from a prior internet or API event, Personalization makes decisions using that locale.