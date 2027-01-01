---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c28f08723f2580116aa8238fbd7510e3716e1a3969a0b3d1c6ff63d68e33df
title: Considerations for Objects to Always Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_profile_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_profile_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58aadcb9278476fd971c01cdd80a0ab94e66a3b10ee59329fa3ec73d2d758574
description: Keep some considerations in mind when defining objects to always search for a user profile in global search.
products:
  - Cross Cloud
release: "264"
---
# Considerations for Objects to Always Search

Keep some considerations in mind when defining objects to always search for a user profile in global search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

- When you remove an object from the list, it can still show in the search results based on the objects Einstein determines to show.
- Einstein Search orders the search results, which you can’t change. Other factors can also influence a result’s relevance. See [How Search Results Are Ordered](https://help.salesforce.com/articleView?id=ai.search_relevancy.htm&type=5&language=en_US).
- Choosing objects for a user’s profile doesn’t guarantee that they’re included in the search results. Org and user permissions can prevent the selected objects from being included. For example, you include contacts as an object to always search for Sales users, but if Sales users don’t have permissions to see contacts, Einstein Search doesn’t return contacts in the results.
- The objects that you choose don’t affect search layouts and search filters.

#### See Also

- [Select Which Objects to Always Search in Global Search](https://help.salesforce.com/s/articleView?id=ai.search_ai_assign_result_objs.htm&release=264.0.0&type=5 "For new and inactive users, Einstein sometimes doesn’t have enough data to accurately determine which objects to search. For these users, search results can exclude important objects. Select objects to always search for a user profile to ensure that important objects are always included. You need a global search configuration to define objects to always search.")