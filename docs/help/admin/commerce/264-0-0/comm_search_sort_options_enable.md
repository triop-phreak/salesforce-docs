---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa891723f667427031f4ca6b247bafc913d27321bd875c93360703b1e7ed7414
title: Enable or Disable Sort for Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_sort_options_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_sort_options_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49a1a795bf33edc03ca7fe79055638fb4a8b742167920fd6e6690dcfb1c6c42e
description: Sorting is enabled for search and category pages in B2B Commerce stores by default. However, you can control whether customers can see the sorting menu that appears on these pages with the Results Layout component. You can change the sorting properties on any page that uses the Results Layout component.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable or Disable Sort for Search Results

Sorting is enabled for search and category pages in B2B Commerce stores by default. However, you can control whether customers can see the sorting menu that appears on these pages with the Results Layout component. You can change the sorting properties on any page that uses the Results Layout component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Because each instance of the Results Layout component is unique, set properties on each instance separately.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. From the Pages dropdown menu, select **Search Results** or **Category Detail**.
4. Select the **Results Layout** component.
5. In the Sorting Menu section, select the **Show sorting menu** checkbox so users can sort search results. Deselect it to disable sorting.
6. Publish the store.
    
    The sorting menu appears only when a search returns results. The selected sorting option remains enabled for the current search results, unless you change it. When you issue another search request, the sorting option reverts to the first sort option in the sorting menu.

#### See Also

- [Add a Sort Rule](https://help.salesforce.com/s/articleView?id=commerce.comm_search_sort_rule_add.htm&release=264.0.0&type=5 "Create a sort rule based on available products and product attributes to let customers arrange results in search and category pages for B2B Commerce stores.")
- [Edit or Delete a Sort Rule](https://help.salesforce.com/s/articleView?id=commerce.comm_search_sort_rule_edit_delete.htm&release=264.0.0&type=5 "You can edit a sort rule and change where it appears in the sorting menu of your B2B Commerce store. To remove a sort rule from the sorting menu, delete the rule.")