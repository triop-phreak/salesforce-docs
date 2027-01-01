---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c82b7b04c7100db9d8f308d21d436ce9b2b6d556c100e2a5ff5e6e6fc3d2ac46
title: Review and Apply Search Merchandising Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_merchantagent_searchrecommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_merchantagent_searchrecommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03f74df4020ca32528909fb33d3ab4b8e783f821d4fad883d872ee218589e346
description: Improve product discovery in your webstore with the B2B Commerce merchant agent. The agent analyzes search merchandising opportunities every hour and recommends rules to boost or bury products, pin products in categories, and add search synonyms. Review each recommendation, apply the rules that support your merchandising strategy, or dismiss recommendations that you don't want to use.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Review and Apply Search Merchandising Recommendations

Improve product discovery in your webstore with the B2B Commerce merchant agent. The agent analyzes search merchandising opportunities every hour and recommends rules to boost or bury products, pin products in categories, and add search synonyms. Review each recommendation, apply the rules that support your merchandising strategy, or dismiss recommendations that you don't want to use.

The merchant agent uses the Commerce Search Merchandising subagent to collect and analyze data from Data Cloud. To set up Data Cloud, see [Set Up Data 360 for B2B Commerce.](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&language=en_US).

The Search Merchandising Recommendations insight under Top Insights and Recommendations on the Store home page summarizes the available recommendation types.

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Home**.
3. On the Search Merchandising Recommendations insight, click **Review Recommendations**.
    
    The B2B Commerce merchant agent chat window opens and lists recommendations for your store.
4. Review and apply the Boost, Bury, and Pin recommendations.
    1. Click Boost, Bury, or Pin on a recommendation card to open the proposed rule.
    2. Review the draft rule that the merchant agent created.
    3. To edit a value in the recommended rule, click the edit icon next to the value.
    4. Click **Apply Rule** to create the Boost, Bury, or Pin rule.
        
        If you don't want to apply a rule, dismiss the recommendation.
5. To manage synonym recommendations, click **Review Synonyms**.
    
    The Synonym Rules page opens. From this page, you can create, edit, or delete synonym rules. See [Synonym Rules for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_search_synonym_rules_for_b2b_stores.htm&language=en_US).

#### See Also

- [Set Up Data 360 for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&language=en_US)
- [Synonym Rules for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_search_synonym_rules_for_b2b_stores.htm&language=en_US)
- [Add Agentforce Merchandising for B2B Stores Subagents](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant_add_topics.htm&language=en_US)