---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c51684de43cf92f28dd3aa66ce8c2791997861883ec414bcf0fe570f1de7487
title: Turn On B2C Commerce Einstein Search Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_search_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32318e783285a7136e6eab08c73e3c5305cd875253719624cde13713287fe10b
description: Turn on B2C Commerce Einstein Search Recommendations in Search Preferences to give shoppers personalized, real-time type-ahead guidance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Turn On B2C Commerce Einstein Search Recommendations

Turn on B2C Commerce Einstein Search Recommendations in Search Preferences to give shoppers personalized, real-time type-ahead guidance.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Turning on Einstein Search Recommendations gives shoppers Einstein-generated, personalized auto-correction and term completion.

Turning on Einstein Search Recommendations doesn't directly affect the recent search and popular search functions. These searches require additional storefront development efforts. For more information, see the _getRecentSearchPhrases_ and _getPopularSearchPhrases_ method details in the [Class SuggestModel](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/index.html?target=class_dw_suggest_SuggestModel.html) API or the [Search Suggestions Shopper Commerce API (SCAPI) endpoint](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=getSearchSuggestions) documentation.

When Einstein Search Recommendations generate search phrase suggestions, the suggestions aren't affected by the suggestion term blocklist. In addition, Einstein Search Recommendations aren't guaranteed to yield results.

To turn on Einstein Search Recommendations:

1. In Business Manager, click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Search** | **Search Preferences**.
2. Select **Einstein Search Recommendations**.
3. Click **Apply**.

#### See Also

- [B2C Commerce Einstein Search Dictionaries](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_search_dict.htm&release=264.0.0&type=5 "B2C Commerce Einstein Search Dictionaries analyze the searches on your site and recommend synonym lists for terms that shoppers search for but aren't in your dictionaries. You can share dictionary data with other merchants to improve the recommendations.")
- [B2C Commerce Einstein Predictive Sort](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_predictive_sort.htm&release=264.0.0&type=5 "B2C Commerce Einstein Predictive Sort calculates each shopper's affinity for your products and uses it in a B2C Commerce sorting rule to order search results and the product display grid.")