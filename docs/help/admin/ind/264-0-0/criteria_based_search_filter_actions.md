---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fcdc0127bf042c08fb00f8e4605f9b7d13c66fdec657939dfcac5a02a6eec36
title: Set Up Search Actions in Criteria-Based Search and Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa943311d480671065fbe3c777b36060cfcbec9e0188128640e4738da2c6730b
description: Define the actions that users can take on search results. Create actions and set up prebuilt actions for your search configurations. Users can select multiple search results and apply an action from the Criteria-Based Search and Filter component.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Search Actions in Criteria-Based Search and Filter

Define the actions that users can take on search results. Create actions and set up prebuilt actions for your search configurations. Users can select multiple search results and apply an action from the Criteria-Based Search and Filter component.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note Users can select individual records or use the Select All feature to perform bulk actions on all search results at once (up to 2,000 records). When configuring flows or Lightning Web Components as actions, ensure they can handle variable record counts, including large bulk selections.

Alternatively, clone a predefined configuration template as a starting point. See [Use a Configuration Template](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_use_a_configuration_template.htm&release=264.0.0&type=5 "Get started quickly by cloning a predefined configuration template instead of building a search, data sync, or action configuration from scratch.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

To add search actions to search configurations, see [Configure the Search Criteria for a Searchable Object](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_criteria.htm&release=264.0.0&type=5 "Help your users quickly search for records based on multiple criteria and decide how they view the results and what actions they can take.").

- **[Create a Search Action](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_create.htm&release=264.0.0&type=5)**  
    Configure flows, Lightning web components, or Omniscripts as actions.
- **[Set Up the Copy Records and Create Report Search Actions](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_copy_report.htm&release=264.0.0&type=5)**  
    Give users the ability to save and share search result details. Internal users and Experience Cloud users can copy data directly from search results. Internal users can also create a report directly from search results.