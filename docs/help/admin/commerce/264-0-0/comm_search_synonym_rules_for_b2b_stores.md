---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af019719f1d24a8c59545bb282b652ba80c8dffd653f82dadd86e3667c1fcd90
title: Synonym Rules for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_synonym_rules_for_b2b_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_synonym_rules_for_b2b_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a40c078c44a3f7eed85216c774576fe3ce73e3df13fecf251e20c850061c43
description: Synonym rules define relationships between different search terms that buyers use to describe the same product. Buyers often search using everyday language rather than your exact catalog terms. By mapping alternate words to your catalog terminology, synonym rules ensure searches return relevant results and make products easier to discover. Configure one-way rules for targeted mappings or two-way rules for fully interchangeable terms. For example, a one-way rule allows a search for “sofa” to return products named “couch”, while a two-way rule ensures searches for either term return results for both.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Synonym Rules for B2B Stores

Synonym rules define relationships between different search terms that buyers use to describe the same product. Buyers often search using everyday language rather than your exact catalog terms. By mapping alternate words to your catalog terminology, synonym rules ensure searches return relevant results and make products easier to discover. Configure one-way rules for targeted mappings or two-way rules for fully interchangeable terms. For example, a one-way rule allows a search for “sofa” to return products named “couch”, while a two-way rule ensures searches for either term return results for both.

Keep these limits and behaviors in mind while creating synonym rules.

- Create up to 100 synonym rules per store. Each rule supports a maximum of 10 words, including the search term.
- Synonym rules are case insensitive.

You can create synonym rules manually or generate AI-based synonyms based on your catalog and shopper behavior.

- **[Create a Synonym Rule for B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_create_synonym_rules.htm&release=264.0.0&type=5)**  
    Define one-way or two-way relationships to map buyer search words to your catalog data. Connect alternate phrasing, informal words, or regional terms to your exact product names to make sure that buyers find relevant products even when they use search terms that don’t exactly match your catalog.
- **[Generate Synonym Rules with AI for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_search_ai_synonym_rules.htm&release=264.0.0&type=5)**  
    Generate synonym rules suggestions from your product catalog and real shopper search behavior. Buyers no longer need to predict search terms to describe the same product.
- **[Edit or Delete a Synonym Rule in B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_edit_delete_synonym_rules.htm&release=264.0.0&type=5)**  
    Modify existing synonym rules or remove rules that no longer apply to your current catalog.
- **[Activate or Deactivate a Synonym Rule in B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_activate_synonym_rules.htm&release=264.0.0&type=5)**  
    Turn synonym rules on or off temporarily to adjust the search behavior without deleting them.

#### See Also

- [B2B Commerce Search and Auto-Correction Management](https://help.salesforce.com/s/articleView?id=commerce.comm_search_typo_tolerance.htm&language=en_US)