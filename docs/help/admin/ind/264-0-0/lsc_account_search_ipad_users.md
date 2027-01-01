---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d4a6f9b590e44dab7d22dd06248082edbd3b208cbd358f3bf91221276d405c6
title: Relevance Based Account Search for iPad Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_ipad_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_ipad_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc7b3295ad8a013a3d142cfafee6eeeff622af95689dffc56d0f92befe17e76b
description: Learn more about the key characteristics of the Relevance-Based Account Search. This enhanced Account Search feature is only available on the iPad, in offline, standard search mode.
products:
  - Life Sciences
release: "264"
---
# Relevance Based Account Search for iPad Users

Learn more about the key characteristics of the Relevance-Based Account Search. This enhanced Account Search feature is only available on the iPad, in offline, standard search mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The enhanced account search is visible only on the iPad’s Account tab. It shows results based on match strength, surfacing the most relevant account matches first. Weaker matches, such as street names, are deprioritized so that you find the most relevant results first.

- The search requires at least three characters to return results. When you enter multiple keywords of three or more characters, all keywords must belong to a single searchable field for the matches to show up in the results. Keywords can’t be matched across different fields, they need to match a single field on an object. When you enter multiple short keywords each under three characters, they're combined into a single phrase to run the search (1).
- As the results show up, the record type count gets populated (2).
- You can continue to use existing actions, like sorting (3) and voice search (4). Manual sorting surfaces results based on alphabetical order of the sort type.
    
    ![The Relevance-Vased Account Search on the iPad, with the search bar, record type count, sort function, and voice search options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_relevance_based_account_search.jpeg)
- Use the dynamic quick filter to switch to account-only, address-only, and a consolidated search mode. Your admin must define the field sets and configure them in the admin console settings. Account-only mode searches the configured fields on the Account, Healthcare Provider, and Provider Account Territory Info objects. Address-only mode searches the configured fields on the Contact Point Address object. Consolidated search mode combines the results from account-only and address-only searches. Consolidated search doesn’t match across fields. It can match keywords across multiple objects, but all the keywords need to match only one field on an object.
    
    ![The Relevance-Based Account Search on the iPad, with the account-only, address-only, and the consolidated filter views.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_relevance_account_search_quick_filters.jpeg)
- You can use the enhanced account search within the existing functionalities, like the Lists and Filters (5).
    
    ![The Relevance-Based Account Search on the iPad, with the lists and filters options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_relevance_based_search_lists_filters.jpeg)

#### See Also

- [Relevance Based Account Search on the iPad](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_relevance_based.htm&release=264.0.0&type=5 "Help users run an enhanced Account Search to find accurate, precise, and relevant results. Configure field sets with which you want users to run the search on the mobile. You can configure and add custom fields, such as custom IDs to the field sets for account, healthcare provider, provider account territory info, and contact point addresses. Then, configure the field sets in the Account Management admin console settings. Users find the matching fields using dynamic filters that identify the category the field belongs to.")