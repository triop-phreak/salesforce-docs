---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01f6c48dfd2777c0cf701ac8eb5d0e4fa72d36440fb768dded82a71acdada7ca
title: How Agentic Commerce Search Affects Native B2C Commerce Search Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_introduction.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_introduction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ddc1e5a6a7208fec5429f85905d2503764384c485730f387132ff84fb636ba4
description: When Agentic Commerce Search for B2C Commerce is on, an AI model powers all standard product searches on your storefront. Some native B2C Commerce Search capabilities continue to operate independently and remain unchanged.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# How Agentic Commerce Search Affects Native B2C Commerce Search Features

When Agentic Commerce Search for B2C Commerce is on, an AI model powers all standard product searches on your storefront. Some native B2C Commerce Search capabilities continue to operate independently and remain unchanged.

Agentic Commerce Search keeps these native B2C Commerce Search features.

- Searches for pages or articles continue to use B2C Commerce's native content search.
- Redirect rules that you configure in Business Manager still work.
- Facet definitions for category pages continue to use your existing B2C Commerce refinement structure. On search results pages, Agentic Commerce Search uses the category-page refinement structure to generate filters from the returned results.

When Agentic Commerce Search is on, native B2C Commerce Search features no longer apply to search and browse results.

- Agentic Commerce Search doesn’t use synonym lists, stop word lists, compound words, hypernyms, searchable attributes, or stemming exceptions that you configure in Merchant Tools. The AI model handles these behaviors.
- Agentic Commerce Search doesn't use Einstein Search Dictionaries or Einstein Predictive Sort.
- Sort rules and storefront sorting options that you configure in Merchant Tools don’t apply to keyword search results. These sort rules continue to apply to category pages. For keyword search, configure single-attribute sort options in Agentic Commerce Search. See [Configure Shopper Sort Options for Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_configure_sort_options.htm&release=264.0.0&type=5 "Customize the sort options that shoppers see in search results when Agentic Commerce Search is on, including display names and sort order. Category pages use your B2C Commerce sort rules.").
- Agentic Commerce Search doesn't support importing or exporting its settings.
- Merchandising rules that you configured in native B2C Commerce Search don't carry over to Agentic Commerce Search. Create the rules in the Agentic Commerce Search Rules dashboard on your development, staging, and production instances. Replication doesn't copy these rules from one instance to another. See [Merchandising Rules in Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_merchandising_rules.htm&release=264.0.0&type=5 "Merchandising rules give you control over specific search results in Agentic Commerce Search for B2C Commerce without replacing AI-driven ranking. Apply them to express business priorities the AI model doesn't address on its own, such as contractual placements, seasonal promotions, or sitewide catalog policies.").

To use Agentic Commerce Search for category browse, ask Salesforce to set it up.

## Feature Support Comparison

This table shows which search capabilities native B2C Commerce Search and Agentic Commerce Search each support.

  
| Feature | B2C Commerce Native Search | Agentic Commerce Search |
| --- | --- | --- |
| Keyword search | Supported | Supported |
| Natural language search | Not supported | Supported |
| Category navigation | Supported | Uses native B2C Commerce Search. |
| Content search | Supported | Routes to native B2C Commerce Search. |
| Sorting | Supported; custom sort rules available | Preconfigured single-attribute sort rules. Custom single-attribute sort rules are available. |
| Variation display mode | Supported | Supported. When you change the display mode, export the full catalog. |
| Slicing groups | Supported | Not supported |
| Bundle and set availability | Supported | Supported |
| Shop the Store (buy online, pick up in store) | Supported | Supported. Ask Salesforce to set up Shop the Store before model training. Shop the Store requires inventory lists. Per-store price books (editable or read-only) work, but don't support incremental updates. |
| Autocorrection | Supported | Not applicable. The AI model handles misspellings through fuzzy matching. |
| "Did you mean?" suggestions | Supported | Not applicable. The AI model returns relevant products through fuzzy matching. |
| Fuzzy matching | Supported | Supported |
| Relevance scores | Supported | Not applicable. The AI model uses its own scoring. |
| Search Index Query Tool | Supported | Not supported |
| Value-type refinement buckets | Supported | Not supported |
| Threshold-type refinement buckets | Supported | Supported |
| Period-type refinement buckets | Supported | Not supported |
| Product suggestions | Supported | Supported |
| Category suggestions | Supported | Supported |
| Einstein personalized suggestions | Supported | Not supported |

Agentic Commerce Search doesn’t include a separate analytics dashboard. To track search and browse performance metrics for your storefront, use [B2C Commerce Reports and Dashboards](https://help.salesforce.com/s/articleView?id=cc.b2c_reports_and_dashboards.htm&type=5&language=en_US).