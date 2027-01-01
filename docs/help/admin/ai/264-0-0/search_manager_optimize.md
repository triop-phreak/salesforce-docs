---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5f956339db8f707ce93c564e3d1efe93184a506deaaf67efa1efa612612b091
title: Optimize Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_optimize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_optimize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58c5a54becfc869b5db730b0b46a8332fdd56fa24f03fdc4e1619500fb5f15e8
description: Ensure that users see relevant results. Manage searchable objects and fields, filter out irrelevant results with rules, and select which objects to always search.
products:
  - Cross Cloud
release: "264"
---
# Optimize Search Results

Ensure that users see relevant results. Manage searchable objects and fields, filter out irrelevant results with rules, and select which objects to always search. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

- **[Manage Searchable Objects and Fields](https://help.salesforce.com/s/articleView?id=ai.search_manager_objects_fields.htm&release=264.0.0&type=5)**  
    Optimize search results and make search more efficient by excluding objects and fields that aren’t important to your users. You can manage searchable objects for each profile in global search and for Experience Cloud configurations. You can manage searchable custom fields for all configurations.
- **[Filter Search with Rules](https://help.salesforce.com/s/articleView?id=ai.search_manager_filter_rules.htm&release=264.0.0&type=5)**  
    Filter out irrelevant results before your users see them by adding rules to a search configuration. Rules are hidden filters that define the scope of the search results to show.
- **[Customize Explicit Search Filters](https://help.salesforce.com/s/articleView?id=ai.search_manager_customize_explicit_filters.htm&release=264.0.0&type=5)**  
    In Einstein Search, you can define explicit search filters that narrow the results based on certain criteria. To further tailor the search experience for specific users, you can customize a default explicit search filter based on a profile for an object. For example, you can customize the search filters that are available for the Contacts object specifically for the Contract Manager profile.
- **[Select Which Objects to Always Search in Global Search](https://help.salesforce.com/s/articleView?id=ai.search_ai_assign_result_objs.htm&release=264.0.0&type=5)**  
    For new and inactive users, Einstein sometimes doesn’t have enough data to accurately determine which objects to search. For these users, search results can exclude important objects. Select objects to always search for a user profile to ensure that important objects are always included. You need a global search configuration to define objects to always search.