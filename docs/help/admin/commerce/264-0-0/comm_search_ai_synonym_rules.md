---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06e18caba2590498f135fa97dca9519500853074baf040fb3f63b90b5acee558
title: Generate Synonym Rules with AI for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_ai_synonym_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_ai_synonym_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cdfaca295edf4b59ce8cfd41fa29464bdedaff41e4868ea4d8f03a3ad57e1e0
description: Generate synonym rules suggestions from your product catalog and real shopper search behavior. Buyers no longer need to predict search terms to describe the same product.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Generate Synonym Rules with AI for B2B Stores

Generate synonym rules suggestions from your product catalog and real shopper search behavior. Buyers no longer need to predict search terms to describe the same product.

Buyers often search using everyday language, abbreviations, and misspellings that don't match your exact catalog terms. Instead of manually creating a rule for every variation, use AI-generated synonym suggestions. The feature analyzes your catalog and recent shopper search activity, including searches that returned no results, and suggests synonyms with a confidence score. Review each suggestion and accept, modify, or dismiss it before it becomes an active rule. AI-generated suggestions complement manual rules, and don't replace them.

AI-generated rules count towards the limit of 100 synonym rules per store and a maximum of 10 words per rule. To create a rule manually, see [Create a Synonym Rule for B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_create_synonym_rules.htm&language=en_US).

The AI synonym suggestions feature is available by request. To turn on this feature, contact your Salesforce Account Executive. Ensure that Agentforce Merchant Agent and Data Cloud licenses are enabled, and then set up Data Cloud for Commerce. See [Set Up Data 360 for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note AI-Generated Synonyms use large language models (LLMs) to automatically suggest synonym candidates based on your product catalog and shopper search behavior. Because generative AI can produce inaccurate or irrelevant results, it's recommended that search admins review, modify, or dismiss all suggestions before activating them as rules.

1. From Setup, in the Quick Find box, find and select **Commerce Setup Assistant**.
2. On the Set Up Data Cloud for Commerce tile, click **Get Started** or **View Details**.
3. From Setup, in the Quick Find box, find and select **Commerce**.
4. In the navigation sidebar, select your store from the Store dropdown.
5. Select **Merchandising** | **Synonym Rules**.
6. Click **Find Synonyms**.
7. Review each suggestion and select one of these actions:
    - Accept: Convert the suggestion into a synonym rule.
    - Modify: Edit the terms or change the rule type before accepting.
    - Dismiss: Remove the suggestion. Dismissing helps improve future recommendations.

#### See Also

- [Create a Synonym Rule for B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_create_synonym_rules.htm&release=264.0.0&type=5 "Define one-way or two-way relationships to map buyer search words to your catalog data. Connect alternate phrasing, informal words, or regional terms to your exact product names to make sure that buyers find relevant products even when they use search terms that don’t exactly match your catalog.")
- [Synonym Rules for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_search_synonym_rules_for_b2b_stores.htm&release=264.0.0&type=5 "Synonym rules define relationships between different search terms that buyers use to describe the same product. Buyers often search using everyday language rather than your exact catalog terms. By mapping alternate words to your catalog terminology, synonym rules ensure searches return relevant results and make products easier to discover. Configure one-way rules for targeted mappings or two-way rules for fully interchangeable terms. For example, a one-way rule allows a search for “sofa” to return products named “couch”, while a two-way rule ensures searches for either term return results for both.")