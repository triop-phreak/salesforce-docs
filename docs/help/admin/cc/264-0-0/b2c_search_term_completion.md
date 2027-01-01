---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ac5d7a78f8397332e072a352839cd00311198531971890db746244e1e4230e5
title: Search Term Completion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_search_term_completion.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_search_term_completion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 651f5c46487e5f4f242df100e13dbeefba3b7d87942eb8ac4b36c9eada76bcad
description: Use B2C Commerce to provide search suggestion capabilities in your storefront application. While customers are entering text into the storefront search box, suggestions appear, helping them to locate items faster.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Search Term Completion

Use B2C Commerce to provide search suggestion capabilities in your storefront application. While customers are entering text into the storefront search box, suggestions appear, helping them to locate items faster.

B2C Commerce automatically uses all category show names and product brand names as search suggestions, to which you can add phrases that are unique to your business. When you customize search suggestions, consider phrases or products that are commonly found in your business, and phrases that you want to exclude from search suggestions. You can also import explicit suggestions.

All search phrases are then included in a special suggest index, and are used as search term suggestions in the storefront. At any time, view your site's suggestion list along with calculated hit counts.

If you add or edit phrases to the search index, update the search suggestion index for them to be included.

Enable search suggestions by clicking App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then selecting **site** | **Merchant Tools** | **Search** | **Search Preferences**. This preference, like all other search preferences, is instance type-specific.