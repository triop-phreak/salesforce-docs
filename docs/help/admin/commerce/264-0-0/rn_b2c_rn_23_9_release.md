---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc9bed3374a3ab7ed9b6261c2b393382be170d43785269d7b9b3c551b421dd9a
title: 23.9 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_9_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_9_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37acbab536bd16badae00723c4be66849a479bcad700fa2d7005c49afacbbeb6
description: The B2C Commerce 23.9 release occurs Aug 17, 2023 through Oct 03, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.9 Release

The B2C Commerce 23.9 release occurs Aug 17, 2023 through Oct 03, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Improve Code Profiler Tracking](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_improve_code_profiler_tracking.htm&release=264.0.0&type=5)**  
    The Code Profiler Script API calls (shown as SCRIPT\_API) are no longer measured when using Production Mode. This change improves code profiler tracking without causing performance issues.
- **[Improve Product Search Result in Japanese](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_improve_product_search_results_in_japanese.htm&release=264.0.0&type=5)**  
    You can now enable a new language analyzer for Japanese locales in B2C Commerce. The new analyzer supports advanced methods for search query tokenization. This enhancement provides more relevant search results for product searches in the Japanese language. It also reduces the merchandising effort to optimize storefront search for Japanese locales. For example, setting up additional synonyms and search dictionary entries.
- **[Protect Against Brute Force Attacks](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_protect_against_brute_force_attacks.htm&release=264.0.0&type=5)**  
    Starting September 12, 2023, B2C Commerce will introduce custom rate limits rules for the eCDN CDN-API. Rate limiting rules allow you to specify rate limits for requests that match a particular expression and then perform an action when those rate limits are reached.